import { useEffect, useRef } from 'react';
import { Answer } from '../types/quiz';

interface TimeAnalysisChartProps {
  answers: Answer[];
}

function TimeAnalysisChart({ answers }: TimeAnalysisChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const maxTime = Math.max(...answers.map(a => a.timeSpent), 1);
    const barWidth = chartWidth / answers.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    answers.forEach((answer, index) => {
      const barHeight = (answer.timeSpent / maxTime) * chartHeight;
      const x = padding + index * barWidth + barWidth * 0.2;
      const y = canvas.height - padding - barHeight;
      const width = barWidth * 0.6;

      ctx.fillStyle = answer.isCorrect ? '#3b82f6' : '#ef4444';
      ctx.fillRect(x, y, width, barHeight);

      ctx.fillStyle = '#6b7280';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`Q${index + 1}`, x + width / 2, canvas.height - padding + 15);

      ctx.fillText(`${answer.timeSpent}s`, x + width / 2, y - 5);
    });
  }, [answers]);

  return (
    <div className="flex flex-col items-center">
      <canvas ref={canvasRef} width={400} height={200} />
      <div className="mt-4 flex gap-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="text-sm text-gray-700">Correct Answer</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-sm text-gray-700">Incorrect Answer</span>
        </div>
      </div>
    </div>
  );
}

export default TimeAnalysisChart;