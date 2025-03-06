import React, { useState, useEffect } from "react";
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  TabContainer,
  TabButton,
  BusListContainer,
  TimeItem,
  RouteNoTitle
} from "./GetAllPredictTime.styled";
import {
  getPredictedDepartureTimeForAll,
  getPredictedDepartureTimeForBus
} from "../../../../server/bus";

// 버스 선택 옵션 (전체 조회 포함) - 1113 대신 1303 사용
const busRoutes = ["전체", "1150", "1117", "1303", "1005"];

// 데이터의 유효성을 현재 선택된 탭에 따라 검증하는 함수
const isValidData = (data: any, selectedBus: string) => {
  if (!data || !data.predictedDownTimes) return false;
  if (selectedBus === "전체") {
    // 전체 조회: predictedDownTimes는 객체여야 함
    return typeof data.predictedDownTimes === "object" && !Array.isArray(data.predictedDownTimes);
  } else {
    // 특정 버스 조회: predictedDownTimes는 배열이어야 함
    return Array.isArray(data.predictedDownTimes);
  }
};

const GetAllPredictTime: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBus, setSelectedBus] = useState("전체");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSortedView, setIsSortedView] = useState(false);

  // 탭 전환 시 즉시 데이터 초기화 및 전체 탭이 아닌 경우 정렬 뷰 리셋
  useEffect(() => {
    setData(null);
    if (selectedBus !== "전체") {
      setIsSortedView(false);
    }
  }, [selectedBus]);

  // API 호출을 통해 데이터 불러오기
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      let response;
      if (selectedBus === "전체") {
        response = await getPredictedDepartureTimeForAll();
      } else {
        response = await getPredictedDepartureTimeForBus(selectedBus);
      }
      setData(response);
    } catch (err) {
      console.error(err);
      setError("데이터를 불러오는데 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 모달이 열릴 때와 버스 선택이 변경될 때마다 데이터를 새로 불러옴
  useEffect(() => {
    if (isModalOpen) {
      fetchData();
    }
  }, [isModalOpen, selectedBus]);

  // 현재 시간 기준으로 가장 빠른(미래의) 시간을 찾는 함수 (문자열 배열 기준)
  const getClosestTime = (times: string[]) => {
    const now = new Date();
    const upcomingTimes = times.filter((time) => new Date(time) >= now);
    if (upcomingTimes.length === 0) return null;
    upcomingTimes.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    return upcomingTimes[0];
  };

  // merged array({bus, time}[]) 기준으로 현재 시간 이후 가장 빠른 시간을 찾는 함수
  const getClosestTimeMerged = (merged: { bus: string; time: string }[]) => {
    const now = new Date();
    const upcoming = merged.filter(item => new Date(item.time) >= now);
    if (upcoming.length === 0) return null;
    upcoming.sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());
    return upcoming[0].time;
  };

  // 시간 형식을 사용자 친화적으로 변환 (HH:MM 형식)
  const formatTime = (timeStr: string) => {
    const date = new Date(timeStr);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <>
      <Button onClick={() => setIsModalOpen(true)}>
        예상 출발 시간 확인
      </Button>
      {isModalOpen && (
        <ModalOverlay>
          <ModalContent>
            <ModalHeader>
              예상 출발 시간
              <ModalCloseButton onClick={() => setIsModalOpen(false)}>
                ×
              </ModalCloseButton>
            </ModalHeader>
            <ModalBody>
              <TabContainer>
                {busRoutes.map((bus) => (
                  <TabButton
                    key={bus}
                    active={selectedBus === bus}
                    onClick={() => setSelectedBus(bus)}
                  >
                    {bus}
                  </TabButton>
                ))}
              </TabContainer>

              {selectedBus === "전체" && (
                <div style={{ marginBottom: "16px" }}>
                  <label>
                    <input
                      type="checkbox"
                      checked={isSortedView}
                      onChange={(e) => setIsSortedView(e.target.checked)}
                    />
                    &nbsp;버스 상관없이 시간순 정렬
                  </label>
                </div>
              )}

              {loading ? (
                <div>로딩중...</div>
              ) : error ? (
                <div>{error}</div>
              ) : !isValidData(data, selectedBus) ? (
                <div>로딩중...</div>
              ) : selectedBus === "전체" ? (
                isSortedView ? (
                  // 버스 상관없이 시간순 정렬
                  (() => {
                    const mergedTimes: { bus: string; time: string }[] = Object.entries(
                      data.predictedDownTimes
                    ).flatMap(([bus, times]) =>
                      (times as string[]).map((time) => ({ bus, time }))
                    );
                    mergedTimes.sort(
                      (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime()
                    );
                    const closest = getClosestTimeMerged(mergedTimes);
                    return (
                      <BusListContainer>
                        {mergedTimes.map((item, index) => (
                          <TimeItem key={index} highlight={closest === item.time}>
                            {`버스 ${item.bus} - ${formatTime(item.time)}`}
                          </TimeItem>
                        ))}
                      </BusListContainer>
                    );
                  })()
                ) : (
                  // 버스 상관없이 시간순 정렬 끔 -> 버스별로 분리해서 보여줌
                  Object.keys(data.predictedDownTimes).map((route) => {
                    const times: string[] = data.predictedDownTimes[route];
                    const closest = getClosestTime(times);
                    return (
                      <BusListContainer key={route}>
                        <RouteNoTitle>{route} 번</RouteNoTitle>
                        {times.map((time, index) => (
                          <TimeItem key={index} highlight={closest === time}>
                            {formatTime(time)}
                          </TimeItem>
                        ))}
                      </BusListContainer>
                    );
                  })
                )
              ) : (
                // 특정 버스 조회: predictedDownTimes는 배열임
                <BusListContainer>
                  <h3>버스 {data.routeNo || selectedBus}</h3>
                  {data.predictedDownTimes.map((time: string, index: number) => {
                    const closest = getClosestTime(data.predictedDownTimes);
                    return (
                      <TimeItem key={index} highlight={closest === time}>
                        {formatTime(time)}
                      </TimeItem>
                    );
                  })}
                </BusListContainer>
              )}
            </ModalBody>
            <ModalFooter>
              <Button onClick={() => setIsModalOpen(false)}>닫기</Button>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      )}
    </>
  );
};

export default GetAllPredictTime;
