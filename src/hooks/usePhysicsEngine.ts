import { useEffect, useRef, useState, useCallback } from 'react';
import Matter from 'matter-js';
import { calculateBoxDimensions } from '../utils/textMeasurement';

export interface TextBox {
  id: string;
  text: string;
  body: Matter.Body;
  topic: string;
  createdAt: number;
}

export const usePhysicsEngine = () => {
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const [textBoxes, setTextBoxes] = useState<TextBox[]>([]);
  const [isEngineReady, setIsEngineReady] = useState(false);

  useEffect(() => {
    // 엔진 생성
    const engine = Matter.Engine.create();
    engine.world.gravity.y = 0.8;
    engine.world.gravity.scale = 0.001;
    engineRef.current = engine;

    // 러너 생성
    const runner = Matter.Runner.create();
    runnerRef.current = runner;

    // 바닥 생성
    const ground = Matter.Bodies.rectangle(
      window.innerWidth / 2,
      window.innerHeight - 10,
      window.innerWidth,
      20,
      {
        isStatic: true,
        render: { visible: false },
        friction: 0.8,
        restitution: 0.3,
      },
    );

    // 벽 생성 (좌우 경계)
    const leftWall = Matter.Bodies.rectangle(
      -10,
      window.innerHeight / 2,
      20,
      window.innerHeight,
      { isStatic: true, render: { visible: false } },
    );
    const rightWall = Matter.Bodies.rectangle(
      window.innerWidth + 10,
      window.innerHeight / 2,
      20,
      window.innerHeight,
      { isStatic: true, render: { visible: false } },
    );

    // 월드에 바디 추가
    Matter.World.add(engine.world, [ground, leftWall, rightWall]);

    // 엔진 실행
    Matter.Runner.run(runner, engine);

    setIsEngineReady(true);

    // 윈도우 리사이즈 핸들러
    const handleResize = () => {
      // 바닥과 벽 위치 업데이트
      Matter.Body.setPosition(ground, {
        x: window.innerWidth / 2,
        y: window.innerHeight - 10,
      });
      Matter.Body.setPosition(rightWall, {
        x: window.innerWidth + 10,
        y: window.innerHeight / 2,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (runner) Matter.Runner.stop(runner);
      if (engine) Matter.Engine.clear(engine);
      setIsEngineReady(false);
    };
  }, []);

  const addTextBox = useCallback(
    (text: string, topic: string) => {
      if (!engineRef.current || !isEngineReady) return;

      // 중복 호출 방지
      const id =
        Date.now().toString() + Math.random().toString(36).substr(2, 9);

      setTextBoxes((prev) => {
        const newTextBoxes = [...prev];

        // 최대 8개 제한
        if (newTextBoxes.length >= 8) {
          // 가장 오래된 텍스트 박스 제거
          const oldestBox = newTextBoxes.shift();
          if (oldestBox) {
            Matter.World.remove(engineRef.current!.world, oldestBox.body);
          }
        }

        // 동적 텍스트 크기 계산
        const { width: totalWidth, height: totalHeight } =
          calculateBoxDimensions(text);

        // 화면 경계를 고려한 랜덤 x 위치
        const margin = totalWidth / 2 + 20; // 박스 반너비 + 여유공간
        const x = Math.random() * (window.innerWidth - margin * 2) + margin;
        const y = 50;

        const body = Matter.Bodies.rectangle(x, y, totalWidth, totalHeight, {
          restitution: 0.4,
          friction: 0.8,
          frictionAir: 0.01,
          density: 0.001,
        });

        Matter.World.add(engineRef.current!.world, body);

        const newBox: TextBox = {
          id,
          text,
          body,
          topic,
          createdAt: Date.now(),
        };

        newTextBoxes.push(newBox);
        return newTextBoxes;
      });
    },
    [isEngineReady],
  );

  const removeTextBox = useCallback((id: string) => {
    if (!engineRef.current) return;

    setTextBoxes((prev) => {
      const boxToRemove = prev.find((box) => box.id === id);
      if (boxToRemove) {
        Matter.World.remove(engineRef.current!.world, boxToRemove.body);
      }
      return prev.filter((box) => box.id !== id);
    });
  }, []);

  return {
    textBoxes,
    addTextBox,
    removeTextBox,
    isEngineReady,
  };
};
