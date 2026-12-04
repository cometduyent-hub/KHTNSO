'use client';
import { useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';

const instruments = [
  { name: 'Thước thẳng', unit: 'cm', icon: '📏' }, { name: 'Thước kẹp', unit: 'mm', icon: '🗜️' },
  { name: 'Thước đo góc', unit: '°', icon: '📐' }, { name: 'Bình chia độ', unit: 'mL', icon: '🧪' },
  { name: 'Cân điện tử', unit: 'g', icon: '⚖️' }, { name: 'Ampe kế', unit: 'A', icon: '〰️' },
  { name: 'Vôn kế', unit: 'V', icon: '🔋' }, { name: 'Nhiệt kế', unit: '°C', icon: '🌡️' },
];
export default function MeasurementDashboard() {
  const [count, setCount] = useState(3); const [values, setValues] = useState([12, 13, 11]);
  const [quantity, setQuantity] = useState('Chiều dài'); const [symbol, setSymbol] = useState('l');
  const [unit, setUnit] = useState('cm'); const [instrument, setInstrument] = useState('Thước thẳng');
  const [resolution, setResolution] = useState('0.1'); const [title, setTitle] = useState('Báo cáo thực hành đo lường');
  const [note, setNote] = useState(''); const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  const mean = useMemo(() => values.reduce((a, b) => a + b, 0) / Math.max(1, values.length), [values]);
  const randomError = useMemo(() => values.reduce((a, b) => a + Math.abs(b - mean), 0) / Math.max(1, values.length), [values, mean]);
  const instrumentError = Number(resolution) > 0 ? Number(resolution) / 2 : 0;
  const absoluteError = randomError + instrumentError;
  const relativeError = mean ? absoluteError / Math.abs(mean) * 100 : 0;
  function exportCsv() {
    const rows = [['BÁO CÁO THỰC HÀNH', title], ['Đại lượng', quantity], ['Kí hiệu', symbol], ['Đơn vị', unit], ['Dụng cụ', instrument], ['Độ chia nhỏ nhất', resolution], ['Số lần đo', count], ['Giá trị đo', ...values], ['Giá trị trung bình', mean], ['Sai số ngẫu nhiên trung bình', randomError], ['Sai số dụng cụ ước tính', instrumentError], ['Sai số tuyệt đối ước tính', absoluteError], ['Sai số tương đối (%)', relativeError], ['Nhận xét', note]];
    const csv = rows.map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'bao-cao-thuc-hanh.csv'; a.click(); URL.revokeObjectURL(url);
  }
  async function saveReport() {
    if (!supabase) { setMessage('Chưa cấu hình Supabase.'); return; }
    setBusy(true); setMessage('');
    try {
      const { data: auth } = await supabase.auth.getUser(); if (!auth.user) throw new Error('Vui lòng đăng nhập để lưu báo cáo.');
      const { data: report, error } = await supabase.from('lab_reports').insert({ user_id: auth.user.id, title: title.trim() || 'Báo cáo thực hành', objective: `Đo ${quantity} bằng ${instrument}`, observations: note, computed_results: { quantity, symbol, unit, instrument, measurements: values, mean, random_error: randomError, instrument_error: instrumentError, absolute_error: absoluteError, relative_error_percent: relativeError }, status: 'draft' }).select('id').single();
      if (error) throw error;
      const { error: measurementError } = await supabase.from('lab_measurements').insert({ report_id: report.id, quantity_name: quantity, symbol, unit, instrument, instrument_resolution: Number(resolution) || null, measurements: values, mean_value: mean, absolute_error: absoluteError, relative_error_percent: relativeError, calculation: { random_error: randomError, instrument_error: instrumentError } });
      if (measurementError) throw measurementError;
      setMessage(`Đã lưu báo cáo (mã ${report.id.slice(0, 8)}).`);
    } catch (error: any) { setMessage(`Chưa lưu được: ${error.message || 'Lỗi không xác định'}.`); }
    finally { setBusy(false); }
  }
  return <div className="space-y-5">
    <section className="rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-black text-slate-900">Chọn dụng cụ đo</h3><p className="mt-1 text-sm text-slate-500">Chọn dụng cụ để tự điền đơn vị tương ứng.</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">{instruments.map(item => <button key={item.name} onClick={() => { setInstrument(item.name); setUnit(item.unit); }} className={`rounded-xl border p-3 text-left ${instrument === item.name ? 'border-sky-500 bg-sky-50 ring-1 ring-sky-200' : 'border-slate-200 hover:bg-slate-50'}`}><span className="text-2xl">{item.icon}</span><span className="mt-1 block text-xs font-bold">{item.name}</span></button>)}</div>
    </section>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-black text-slate-900">Phiếu đo và xử lí số liệu</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">Tên báo cáo<input className="input" value={title} onChange={e => setTitle(e.target.value)} /></label><label className="text-sm font-semibold">Đại lượng<input className="input" value={quantity} onChange={e => setQuantity(e.target.value)} /></label><label className="text-sm font-semibold">Kí hiệu<input className="input" value={symbol} onChange={e => setSymbol(e.target.value)} /></label><label className="text-sm font-semibold">Đơn vị<input className="input" value={unit} onChange={e => setUnit(e.target.value)} /></label><label className="text-sm font-semibold">Độ chia nhỏ nhất<input className="input" type="number" min="0" step="any" value={resolution} onChange={e => setResolution(e.target.value)} /></label><label className="text-sm font-semibold">Số lần đo<select className="input" value={count} onChange={e => { const n = Math.max(1, Math.min(10, Number(e.target.value))); setCount(n); setValues(old => Array.from({ length: n }, (_, i) => old[i] ?? 0)); }} >{Array.from({ length: 10 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} lần</option>)}</select></label></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{values.map((value, index) => <label key={index} className="text-sm font-semibold">Lần đo {index + 1} ({unit})<input className="input" type="number" step="any" value={value} onChange={e => setValues(old => old.map((v, i) => i === index ? (e.target.value === '' ? 0 : Number(e.target.value)) : v))} /></label>)}</div>
      <label className="mt-4 block text-sm font-semibold">Nhận xét / ghi chú<textarea className="input min-h-24" value={note} onChange={e => setNote(e.target.value)} placeholder="Mô tả thao tác, hiện tượng và nguồn sai số…" /></label>
      <div className="mt-5 grid grid-cols-2 gap-2 xl:grid-cols-4">{[{ label: 'Giá trị trung bình', value: `${mean.toFixed(4)} ${unit}` }, { label: 'Sai số ngẫu nhiên TB', value: randomError.toFixed(4) }, { label: 'Sai số dụng cụ ước tính', value: instrumentError.toFixed(4) }, { label: 'Sai số tương đối', value: `${relativeError.toFixed(2)}%` }].map(item => <div key={item.label} className="rounded-xl bg-sky-50 p-3"><span className="text-xs text-slate-500">{item.label}</span><div className="mt-1 font-black text-slate-900">{item.value}</div></div>)}</div>
      <p className="mt-3 text-xs text-slate-500">Sai số dụng cụ đang ước tính bằng một nửa độ chia nhỏ nhất; cần điều chỉnh theo hướng dẫn của bài học và dụng cụ thực tế.</p>
      <div className="mt-5 flex flex-wrap gap-2"><button className="btn bg-sky-950 text-white" onClick={() => void saveReport()} disabled={busy}>{busy ? 'Đang lưu…' : 'Lưu báo cáo lên Cloud'}</button><button className="btn border" onClick={exportCsv}>Xuất CSV</button><button className="btn border" onClick={() => window.print()}>In / Lưu PDF</button></div>
      {message && <p className="mt-3 break-words text-sm text-sky-900" role="status">{message}</p>}
    </section>
  </div>;
}
