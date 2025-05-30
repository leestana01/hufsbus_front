// 관리자 - 승인된 광고 게시 / 수정 페이지 (웹 & 카카오 통합)
// route : /admin/ads/:type/edit

import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { TitleContainer } from "../AdList/AdList.styled";
import { ShortcutTitle } from "../../../../components/Shortcut/Shortcut.styled";
import type {
  DropResult,
  DroppableProvided,
  DraggableProvided,
} from "@hello-pangea/dnd";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import {
  AdManagerContainer,
  AdManagerItem,
  AdManagerTitle,
  AdManagerLink,
  AdManagerFileContainer,
  AdManagerFileInfo,
  AdManagerButtonGroup,
  FileButton,
  EditButton,
  DeleteButton,
  Modal,
  ModalContent,
  ModalHeader,
  CloseButton,
  ModalButtons,
  Button,
  EditableField,
} from "./AdEdit.styled";
import AdminHome from "../../components/AdminHome";
import { HomeButtonContainer } from "../../components/AdminHome.styled";
import axiosInstance from "../../../../server/axiosInstance";

interface Ad {
  id: number;
  title: string;
  redirectUrl: string;
  imageUrl: string;
}

const AdEdit = () => {
  const { type } = useParams<{ type: string }>();
  const [ads, setAds] = useState<Ad[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingBackup, setEditingBackup] = useState<Ad | null>(null); // 수정 시 임시로 데이터 저장
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});

  // 광고 목록 조회
  const fetchAds = async () => {
    if (type !== "web" && type !== "kakao") {
      setError("잘못된 광고 타입입니다.");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await axiosInstance.get(`/api/${type}/ads/list`);

      if (response.data.success) {
        const ads: Ad[] = response.data.data.map((ad: any) => ({
          id: ad.id,
          title: ad.title ?? "(제목 없음)", // 에러 방지
          redirectUrl: ad.redirectUrl ?? "(링크 없음)", // 에러 방지
          imageUrl: ad.imageUrl ?? "",
        }));
        setAds(ads);
      } else {
        setError("광고 목록을 불러오는데 실패했습니다.");
      }
    } catch (err) {
      console.error("광고 목록 조회 실패:", err);
      setError("광고 목록을 불러오는데 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  // 승인받은 광고 리스트 호출
  useEffect(() => {
    fetchAds();
  }, [type]);

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(ads);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setAds(items);
  };

  const handleDelete = (id: number) => {
    // console.log("삭제할 광고 ID:", id);
    setDeleteId(id);
  };

  // 광고 수정 함수
  const handleEdit = async (id: number) => {
    if (editingId === id) {
      const adToUpdate = ads.find((ad) => ad.id === id);
      if (!adToUpdate || (type !== "web" && type !== "kakao")) return;

      const isChanged =
        !editingBackup ||
        editingBackup.title !== adToUpdate.title ||
        editingBackup.redirectUrl !== adToUpdate.redirectUrl ||
        editingBackup.imageUrl !== adToUpdate.imageUrl;

      if (!isChanged) {
        setEditingId(null);
        setEditingBackup(null);
        return;
      }

      const payload = [
        {
          id: adToUpdate.id,
          title: adToUpdate.title,
          redirectUrl: adToUpdate.redirectUrl,
          imageUrl: adToUpdate.imageUrl,
        },
      ];

      try {
        const response = await axiosInstance.put(
          `/api/${type}/ads/bulk`,
          payload
        );
        if (response.data.success) {
          alert("광고가 수정되었습니다.");
          setEditingId(null);
          setEditingBackup(null);
        } else {
          setError("광고 수정에 실패했습니다: " + response.data.message);
        }
      } catch (error: any) {
        console.error("광고 수정 실패:", error);
        setError("광고 수정에 실패했습니다.");
      }
    } else {
      const currentAd = ads.find((ad) => ad.id === id) ?? null;
      setEditingBackup(currentAd ? { ...currentAd } : null);
      setEditingId(id);
    }
  };

  const handleSave = async (id: number, field: keyof Ad, value: string) => {
    const updatedAds = ads.map((ad) =>
      ad.id === id ? { ...ad, [field]: value } : ad
    );
    setAds(updatedAds);
  };

  // 광고 삭제 함수
  const confirmDelete = async () => {
    const id = deleteId;

    if (id === null || (type !== "web" && type !== "kakao")) return;

    try {
      await axiosInstance.delete(`/api/${type}/ads/${id}`);
      setAds((prevAds) => prevAds.filter((ad) => ad.id !== id));
      setDeleteId(null);
      setShowCompletionModal(true);
    } catch (error) {
      console.error("광고 삭제 실패:", error);
      setError("광고 삭제에 실패했습니다.");
    }
  };

  // 파일 선택 함수
  const handleFileSelect = (id: number) => {
    const fileInput = fileInputRefs.current[id];
    fileInput?.click();
  };

  // 파일 변경 함수
  const handleFileChange = async (
    id: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || (type !== "web" && type !== "kakao")) return;

    try {
      const extension = file.name.split(".").pop() || "png";
      const byteSize = file.size;
      const imageResponse = await axiosInstance.post(
        "/api/s3/presigned-url/image",
        {
          type,
          extension,
          byteSize,
        }
      );

      const { presignedUrl, imageUrl: uploadedUrl } = imageResponse.data;

      if (!presignedUrl || !uploadedUrl) {
        throw new Error("presignedUrl 또는 imageUrl이 응답에 없습니다.");
      }

      // 이미지 PUT 업로드
      await fetch(presignedUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type,
        },
        body: file,
      });

      // S3 imageUrl로 상태 업데이트
      setAds((prevAds) =>
        prevAds.map((ad) =>
          ad.id === id ? { ...ad, imageUrl: uploadedUrl } : ad
        )
      );
    } catch (error) {
      console.error("이미지 업로드 실패:", error);
      setError("이미지 업로드에 실패했습니다.");
    }
  };

  if (isLoading) return <div>로딩 중...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  const titleMap: Record<string, string> = {
    web: "Web 광고 게시 / 수정",
    kakao: "챗봇 광고 게시 / 수정",
  };

  return (
    <TitleContainer>
      <HomeButtonContainer>
        <ShortcutTitle>{titleMap[type || ""] || "광고 관리"}</ShortcutTitle>
        <AdminHome />
      </HomeButtonContainer>
      <AdManagerContainer>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="ads">
            {(provided: DroppableProvided) => (
              <div {...provided.droppableProps} ref={provided.innerRef}>
                {ads.map((ad, index) => (
                  <Draggable
                    key={ad.id}
                    draggableId={String(ad.id)}
                    index={index}
                  >
                    {(provided: DraggableProvided) => (
                      <AdManagerItem
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <AdManagerTitle>
                          <label>제목</label>
                          {editingId === ad.id ? (
                            <EditableField
                              type="text"
                              value={ad.title}
                              onChange={(e) =>
                                handleSave(ad.id, "title", e.target.value)
                              }
                            />
                          ) : (
                            ad.title
                          )}
                        </AdManagerTitle>

                        <AdManagerLink>
                          <label>연결 링크</label>
                          {editingId === ad.id ? (
                            <EditableField
                              type="text"
                              value={ad.redirectUrl}
                              onChange={(e) =>
                                handleSave(ad.id, "redirectUrl", e.target.value)
                              }
                            />
                          ) : (
                            ad.redirectUrl
                          )}
                        </AdManagerLink>

                        <AdManagerFileContainer>
                          <AdManagerFileInfo>
                            <label>이미지</label>
                            {ad.imageUrl ? (
                              <img
                                src={ad.imageUrl}
                                alt="광고 이미지"
                                style={{
                                  width: "100px",
                                  border: "1px solid #ccc",
                                }}
                              />
                            ) : (
                              "이미지 없음"
                            )}
                            <input
                              type="file"
                              ref={(el) => (fileInputRefs.current[ad.id] = el)}
                              style={{ display: "none" }}
                              accept="image/*"
                              onChange={(e) => handleFileChange(ad.id, e)}
                            />
                          </AdManagerFileInfo>
                          <FileButton
                            onClick={() => handleFileSelect(ad.id)}
                            disabled={editingId !== ad.id} // 수정 모드 아니면 비활성화
                            style={{
                              cursor:
                                editingId === ad.id ? "pointer" : "not-allowed",
                              opacity: editingId === ad.id ? 1 : 0.5,
                            }}
                          >
                            파일 선택
                          </FileButton>
                        </AdManagerFileContainer>
                        <AdManagerButtonGroup>
                          <EditButton onClick={() => handleEdit(ad.id)}>
                            {editingId === ad.id ? "완료" : "수정"}
                          </EditButton>
                          <DeleteButton onClick={() => handleDelete(ad.id)}>
                            삭제
                          </DeleteButton>
                        </AdManagerButtonGroup>
                      </AdManagerItem>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </AdManagerContainer>

      {deleteId !== null && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>광고 삭제</h3>
              <CloseButton onClick={() => setDeleteId(null)}>
                &times;
              </CloseButton>
            </ModalHeader>
            <p>광고를 삭제하시겠습니까?</p>
            <ModalButtons>
              <Button onClick={() => setDeleteId(null)}>아니오</Button>
              <Button variant="primary" onClick={confirmDelete}>
                예
              </Button>
            </ModalButtons>
          </ModalContent>
        </Modal>
      )}

      {showCompletionModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>완료</h3>
              <CloseButton onClick={() => setShowCompletionModal(false)}>
                &times;
              </CloseButton>
            </ModalHeader>
            <p>삭제되었습니다.</p>
            <ModalButtons>
              <Button
                variant="primary"
                onClick={() => setShowCompletionModal(false)}
              >
                확인
              </Button>
            </ModalButtons>
          </ModalContent>
        </Modal>
      )}
    </TitleContainer>
  );
};

export default AdEdit;
