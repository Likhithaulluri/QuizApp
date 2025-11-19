import { useEffect, useRef } from 'react';

interface PerformanceChartProps {
  correctPercentage: number;
  incorrectPercentage: number;
}

function PerformanceChart({ correctPercentage, incorrectPercentage }: PerformanceChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const correctAngle = (correctPercentage / 100) * 2 * Math.PI;
    const startAngle = -Math.PI / 2;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + correctAngle);
    ctx.lineTo(centerX, centerY);
    ctx.fillStyle = '#10b981';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle + correctAngle, startAngle + 2 * Math.PI);
    ctx.lineTo(centerX, centerY);
    ctx.fillStyle = '#ef4444';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 30, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.font = 'bold 24px Arial';
    ctx.fillStyle = '#1f2937';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${correctPercentage}%`, centerX, centerY);
  }, [correctPercentage, incorrectPercentage]);

  return (
    <div className="flex flex-col items-center">
      <canvas ref={canvasRef} width={200} height={200} className="mb-4" />
      <div className="flex gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span className="text-sm text-gray-700">Correct ({correctPercentage}%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-sm text-gray-700">Incorrect ({incorrectPercentage}%)</span>
        </div>
      </div>
    </div>
  );
}

export default PerformanceChart;