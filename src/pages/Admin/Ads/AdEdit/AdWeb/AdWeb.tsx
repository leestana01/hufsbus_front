// 관리자 - Web 광고 게시 / 수정 페이지
// route : /admin/ads/web

import { useState, useRef, useEffect } from "react";
import { TitleContainer } from "../../AdList/AdList.styled";
import { ShortcutTitle } from "../../../../../components/Shortcut/Shortcut.styled";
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
} from "../AdEdit.styled";
import AdminHome from "../../../components/AdminHome";
import { HomeButtonContainer } from "../../../components/AdminHome.styled";
import axiosInstance from "../../../../../server/axiosInstance";

interface Ad {
  id: number;
  title: string;
  redirect_url: string;
  extension: string;
}

const AdWeb = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRefs = useRef<{ [key: number]: HTMLInputElement | null }>({});

  // API: 광고 목록 조회
  useEffect(() => {
    const fetchAds = async () => {
      try {
        setIsLoading(true);
        setError(null);
  
        const response = await axiosInstance.get("/api/ads/web/submit");
  
        if (response.data.success) {
          const adList = response.data.data
            .filter((ad: any) => ad.confirmed === true) // 승인된 광고만
            .map((ad: any) => ({
              id: ad.id,
              title: ad.title,
              redirect_url: ad.redirectUrl,
              extension: ad.imageUrl ? ad.imageUrl.split("/").pop() : "이미지 없음",
            }));
  
          setAds(adList);
        } else {
          setError("광고 목록을 불러오는데 실패했습니다.");
        }
      } catch (error) {
        console.error("광고 목록 조회 실패:", error);
        setError("광고 목록을 불러오는데 실패했습니다.");
      } finally {
        setIsLoading(false);
      }
    };
  
    fetchAds();
  }, []);

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(ads);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setAds(items);

    // API: 광고 순서 업데이트
    try {
      // const orderData = items.map((ad, index) => ({
      //   id: ad.id,
      //   order: index
      // }));
      // await axios.put('/api/ads/web/order', orderData);
    } catch (error) {
      console.error('순서 업데이트 실패:', error);
      // 실패 시 원래 순서로 복구
      setAds(ads);
    }
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (deleteId === null) return;

    try {
      // API: 광고 삭제
      // await axios.delete(`/api/ads/web/${deleteId}`); - 추후 엔드포인트 수정
      setAds(ads.filter((ad) => ad.id !== deleteId));
      setDeleteId(null);
      setShowCompletionModal(true);
    } catch (error) {
      console.error('광고 삭제 실패:', error);
      setError('광고 삭제에 실패했습니다.');
    }
  };

  const handleEdit = (id: number) => {
    if (editingId === id) {
      setEditingId(null);
    } else {
      setEditingId(id);
    }
  };

  const handleSave = async (id: number, field: keyof Ad, value: string) => {
    const updatedAds = ads.map((ad) => 
      ad.id === id ? { ...ad, [field]: value } : ad
    );
    setAds(updatedAds);

    try {
      // API: 광고 정보 업데이트
      // await axios.put(`/api/ads/web/${id}`, { - 추후 엔드포인트 수정
      //   [field]: value
      // });
    } catch (error) {
      console.error('광고 정보 업데이트 실패:', error);
      // 실패 시 원래 값으로 복구
      setAds(ads);
    }
  };

  const handleFileSelect = (id: number) => {
    const fileInput = fileInputRefs.current[id];
    if (fileInput) {
      fileInput.click();
    }
  };

  const handleFileChange = async (
    id: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      // API: 이미지 업로드 - 추후 엔드포인트 수정
      // const formData = new FormData();
      // formData.append('image', file);
      // const response = await axios.post(`/api/ads/web/${id}/image`, formData, { 
      //   headers: {
      //     'Content-Type': 'multipart/form-data'
      //   }
      // });
      
      // 임시 처리
      setAds(ads.map((ad) => 
        ad.id === id ? { ...ad, extension: file.name } : ad
      ));
    } catch (error) {
      console.error('이미지 업로드 실패:', error);
      setError('이미지 업로드에 실패했습니다.');
    }
  };

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <TitleContainer>
      <HomeButtonContainer>
        <ShortcutTitle>Web 광고 게시 / 수정</ShortcutTitle>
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
                              placeholder="광고 제목"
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
                              value={ad.redirect_url}
                              onChange={(e) =>
                                handleSave(ad.id, "redirect_url", e.target.value)
                              }
                              placeholder="광고 링크"
                            />
                          ) : (
                            ad.redirect_url
                          )}
                        </AdManagerLink>
                        <AdManagerFileContainer>
                          <AdManagerFileInfo>
                            <label>이미지</label>
                            {ad.extension}
                            <input
                              type="file"
                              ref={(el) => (fileInputRefs.current[ad.id] = el)}
                              style={{ display: "none" }}
                              accept="image/*"
                              onChange={(e) => handleFileChange(ad.id, e)}
                            />
                          </AdManagerFileInfo>
                          <FileButton onClick={() => handleFileSelect(ad.id)}>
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

export default AdWeb;
