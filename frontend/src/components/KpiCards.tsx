import { SummaryMetrics } from '../types';
import * as React from 'react';

type Props = {
  summary: SummaryMetrics;
};

export default React.memo(function KpiCards({ summary }: Props) {
  const safeNumber = (num: number) => isNaN(num) ? 0 : num;

  return (
    <div className="kpi-cards">
      <div className="card">
        <h3>Total Revenue</h3>
        <div className="value">${safeNumber(summary.totalRevenue).toFixed(2)}</div>
        <span style={{color:'#01a437'}}><img src="/top-arrow.webp" alt="" />16% this month</span>
      </div>
      <div className="card">
        <h3>Total Active Players</h3>
        <div className="value">{safeNumber(summary.totalActivePlayers).toLocaleString()}</div>
        <span style={{color:'#f44336'}}><img src="/bottomicon.png" alt="" />1% this month</span>
      </div>
      <div className="card">
        <h3>Total Playcount</h3>
        <div className="value">{safeNumber(summary.totalPlayCount).toLocaleString()}</div>
      </div>
      <div className="card">
        <h3>Total Clicks</h3>
        <div className="value">{safeNumber(summary.totalClicks).toLocaleString()}</div>
      </div>
      <div className="card">
        <h3>Weighted RTP (%)</h3>
        <div className="value">{safeNumber(summary.weightedAverageRTP).toFixed(2)}%</div>
      </div>
    </div>
  );
});
