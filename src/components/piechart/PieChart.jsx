import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';

export default function FinanceDashboardCard({ transactionArr }) {
    // Financial Data Definitions


    const totalIncome = transactionArr
        .filter(t => t.type === "income")
        .reduce((acc, t) => acc + Number(t.money), 0);

    const totalExpenses = transactionArr
        .filter(t => t.type === "expense")
        .reduce((acc, t) => acc + Number(t.money), 0);

    const totalBalance = totalIncome - totalExpenses;


    // Format numbers to currency format ($5,000.00)
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(value);
    };

    // 1. Chart Data: ONLY includes the cash flow metrics (Income vs Expenses)
    const data = {
        labels: ['Total Income', 'Total Expenses'],
        datasets: [
            {
                data: [totalIncome, totalExpenses],
                backgroundColor: ['#4EDEA3', '#FFB2B7'],
                hoverBackgroundColor: ['#059669', '#dc2626'],
                borderWidth: 3,
                borderColor: 'transparent',
            },
        ],
    };

    // 2. Chart Options
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%', // Makes the inner circle hollow enough for text
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    boxWidth: 12,
                    padding: 20,
                    font: {
                        size: 13,
                        family: 'sans-serif',
                    },
                },
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return ` ${context.label}: ${formatCurrency(context.parsed)}`;
                    },
                },
            },
        },
    };

    return (
        <div style={{
            background: 'linear-gradient(to top right, #1C2539, #222B3D, #272F41)',
            padding: '24px',
            borderRadius: '16px',
            boxShadow: '0 4px 18px rgba(0, 0, 0, 0.05)',
            width: '100%',
            minWidth: '86vw',
            margin: '0 auto',
            fontFamily: 'sans-serif'
        }}>
            {/* Card Header */}
            <h3 style={{ margin: '0 0 20px 0', color: '#BBCABF', fontSize: '18px', textAlign: 'center' }}>
                Financial Overview
            </h3>

            {/* Chart Wrapper with Relative Positioning */}
            <div style={{ position: 'relative', width: '100%', height: '280px' }}>

                <Doughnut data={data} options={options} />

                {/* Center Text Overlay */}
                <div style={{
                    position: 'absolute',
                    top: '42%', // Shifted slightly up to account for the bottom legend space
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                    pointerEvents: 'none' // Ensures tooltips still work when hovering near center
                }}>
                    <span style={{ fontSize: '12px', textTransform: 'uppercase', color: '#BBCABF', fontWeight: '600', letterSpacing: '0.5px' }}>
                        Total Balance
                    </span>
                    <div style={{
                        fontSize: '24px',
                        fontWeight: '700',
                        color: '#BBCABF',
                        marginTop: '4px'
                    }}>
                        {formatCurrency(totalBalance)}
                    </div>
                </div>

            </div>
        </div>
    );
}