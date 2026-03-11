import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

export const TripsChart = ({ labels, data }) => {
    const chartData = {
        labels,
        datasets: [
            {
                label: 'Trips per Month',
                data,
                borderColor: '#D84E55',
                backgroundColor: 'rgba(216, 78, 85, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#D84E55',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#2d2d2d',
                padding: 12,
                titleFont: { size: 14, weight: 'bold' },
                bodyFont: { size: 12 },
                displayColors: false,
            },
        },
        scales: {
            y: { beginAtZero: true, grid: { display: false }, ticks: { font: { weight: 'bold' } } },
            x: { grid: { display: false }, ticks: { font: { weight: 'bold' } } },
        },
    };

    return <Line data={chartData} options={options} />;
};

export const CarbonChart = ({ saved }) => {
    const chartData = {
        labels: ['Carbon Saved', 'Remaining Footprint'],
        datasets: [
            {
                data: [saved, 1000 - saved],
                backgroundColor: ['#10b981', '#f3f4f6'],
                borderWidth: 0,
                hoverOffset: 4,
            },
        ],
    };

    const options = {
        cutout: '80%',
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
        },
    };

    return (
        <div className="relative w-48 h-48 mx-auto">
            <Doughnut data={chartData} options={options} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-green-600">{saved}kg</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">CO₂ Saved</span>
            </div>
        </div>
    );
};

export const RoutesChart = ({ routes }) => {
    const chartData = {
        labels: routes.map(r => r.route),
        datasets: [
            {
                label: 'Trips',
                data: routes.map(r => r.count),
                backgroundColor: '#2d2d2d',
                borderRadius: 8,
            },
        ],
    };

    const options = {
        indexAxis: 'y',
        responsive: true,
        plugins: {
            legend: { display: false },
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { display: false }, ticks: { font: { size: 10, weight: 'bold' } } },
        },
    };

    return <Bar data={chartData} options={options} />;
};
