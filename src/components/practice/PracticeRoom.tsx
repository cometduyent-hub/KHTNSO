'use client';

import { useEffect, useMemo, useState } from 'react';
import MeasurementDashboard from './modules/MeasurementDashboard';
import PencilCircumference from './modules/PencilCircumference';
import StoneVolume from './modules/StoneVolume';
import TableLength from './modules/TableLength';
import BowlCircumference from './modules/BowlCircumference';
import Khtn7Practice from './modules/Khtn7Practice';
import ThreeLearningStudio from '@/components/three/ThreeLearningStudio';
import { resources } from '@/lib/data';

type ModuleId = 'overview' | 'measurement' | 'pencil' | 'stone' | 'table' | 'bowl' | 'khtn7';
const modules: { id: ModuleId; title: string; group: string; description: string; icon: string }[] = [
  { id: 'overview', title: 'Tổng quan', group: 'Điều hướng', description: 'Không gian thực hành tập trung', icon: '⌂' },
  { id: 'measurement', title: 'Đo lường & báo cáo', group: 'Đo lường', description: 'Phiếu đo, xử lí số liệu, lưu và xuất báo cáo', icon: '📐' },
  { id: 'pencil', title: 'Chu vi bút chì', group: 'Đo lường', description: 'Quấn chỉ, đọc số đo và tính chu vi', icon: '✏️' },
  { id: 'stone', title: 'Thể tích viên đá', group: 'Đo lường', description: 'Phương pháp dời chỗ của nước', icon: '🪨' },
  { id: 'table', title: 'Chiều dài bàn', group: 'Đo lường', description: 'Đặt thước và đọc số đo', icon: '📏' },
  { id: 'bowl', title: 'Chu vi miệng chén', group: 'Đo lường', description: 'Dùng dây mềm xác định chu vi', icon: '🥣' },
  { id: 'khtn7', title: 'Thực hành KHTN 7', group: 'Sinh học', description: 'Năm bài thực hành theo SGK', icon: '🌱' },
];

export default function PracticeRoom() {
  const [active, setActive] = useState<ModuleId>('overview');
  const [queryReady, setQueryReady] = useState(false);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('module');
    const aliases: Record<string, ModuleId> = {
      'measurement': 'measurement', 'pencil-circumference': 'pencil', 'pencil': 'pencil',
      'stone-volume': 'stone', 'stone': 'stone', 'table-length': 'table', 'table': 'table',
      'bowl-circumference': 'bowl', 'bowl': 'bowl', 'khtn7': 'khtn7'
    };
    if (requested && aliases[requested]) setActive(aliases[requested]);
    setQueryReady(true);
  }, []);
  const selected = useMemo(() => modules.find((m) => m.id === active) || modules[0], [active]);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-800 text-white">
        <div className="mx-auto max-w-7xl px-5 py-8 md:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-xs font-black tracking-[.24em] text-cyan-200">KHTN SỐ · UNIFIED VIRTUAL LAB</p><h1 className="mt-2 text-3xl font-black md:text-5xl">PHÒNG THỰC HÀNH 3D</h1><p className="mt-3 max-w-3xl text-sm text-sky-100 md:text-base">Một không gian duy nhất cho các bài thực hành Khoa học Tự nhiên. Chọn bài ở bảng điều khiển; nội dung được mở ngay trong phòng, không chuyển sang các phòng riêng.</p></div>
            <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm"><div className="font-bold text-cyan-100">KHÔNG GIAN THỐNG NHẤT</div><div className="mt-1 text-white/80">Một phòng · Nhiều mô-đun</div></div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-white/15 px-3 py-1.5">3D tương tác</span><span className="rounded-full bg-white/15 px-3 py-1.5">Thao tác thí nghiệm</span><span className="rounded-full bg-white/15 px-3 py-1.5">Ghi nhận kết quả</span><span className="rounded-full bg-white/15 px-3 py-1.5">Báo cáo thực hành</span></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="px-3 pb-3 pt-2"><p className="text-xs font-black tracking-widest text-slate-400">BẢNG ĐIỀU KHIỂN</p><h2 className="mt-1 text-lg font-black text-slate-900">Danh mục thực hành</h2></div>
          <div className="space-y-1">
            {modules.map((item) => <button key={item.id} onClick={() => { setActive(item.id); if (item.id !== 'overview') history.replaceState(null, '', `/practice?module=${item.id}`); else history.replaceState(null, '', '/practice'); }} className={`w-full rounded-xl p-3 text-left transition ${active === item.id ? 'bg-sky-950 text-white shadow' : 'text-slate-700 hover:bg-sky-50'}`}>
              <span className="flex items-center gap-3"><span className="text-xl">{item.icon}</span><span className="min-w-0"><span className="block text-sm font-bold">{item.title}</span><span className={`mt-0.5 block text-xs ${active === item.id ? 'text-sky-100' : 'text-slate-500'}`}>{item.description}</span></span></span>
            </button>)}
          </div>
          <div className="mt-4 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-900">Lưu ý an toàn: mô phỏng trên màn hình không thay thế hướng dẫn và giám sát của giáo viên khi thực hành thật.</div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-black tracking-widest text-sky-800">{selected.group.toUpperCase()}</p><h2 className="mt-1 text-2xl font-black text-slate-950">{selected.title}</h2><p className="mt-1 text-sm text-slate-500">{selected.description}</p></div>{active !== 'overview' && <button onClick={() => { setActive('overview'); history.replaceState(null, '', '/practice'); }} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">← Danh mục phòng</button>}</div>
          {!queryReady ? <div className="rounded-2xl border bg-white p-8 text-slate-500">Đang mở không gian thực hành…</div> : (
            <>
              {active === 'overview' && <div className="space-y-5">
                <ThreeLearningStudio mode="lab" title="Không gian thao tác 3D dùng chung" />
                <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm"><div className="grid gap-0 md:grid-cols-[1.1fr_.9fr]"><div className="p-6 md:p-8"><p className="text-xs font-black tracking-widest text-sky-800">WELCOME TO VIRTUAL LAB</p><h3 className="mt-2 text-2xl font-black text-slate-950">Bắt đầu một buổi thực hành</h3><p className="mt-3 text-sm leading-6 text-slate-600">Chọn mô-đun ở bảng bên trái. Mỗi lần chỉ hiển thị một bài thực hành trong cùng giao diện, giúp giáo viên và học sinh không bị phân tán bởi nhiều trang và nhiều khu vực chức năng.</p><button onClick={() => setActive('measurement')} className="mt-5 rounded-xl bg-sky-950 px-4 py-3 text-sm font-bold text-white hover:bg-sky-800">Mở bàn đo lường và báo cáo →</button></div><div className="grid min-h-56 place-items-center bg-gradient-to-br from-slate-950 via-sky-950 to-cyan-800 p-8 text-center text-white"><div><div className="text-6xl">🔬</div><div className="mt-3 text-lg font-black">ONE VIRTUAL LAB</div><div className="mt-1 text-sm text-sky-100">Một không gian thực hành tích hợp</div></div></div></div></div>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{modules.filter(m => m.id !== 'overview').map(m => <button key={m.id} onClick={() => setActive(m.id)} className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"><span className="text-3xl">{m.icon}</span><span className="mt-2 block font-black text-slate-900">{m.title}</span><span className="mt-1 block text-sm text-slate-500">{m.description}</span><span className="mt-3 inline-block text-sm font-bold text-sky-800">Vào thực hành →</span></button>)}</div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div><p className="text-xs font-black tracking-widest text-sky-800">TÀI NGUYÊN BỔ TRỢ</p><h3 className="mt-1 text-xl font-black text-slate-900">Mô phỏng liên kết</h3><p className="mt-1 text-sm text-slate-500">Các tài nguyên mô phỏng ngoài được giữ lại ngay trong tổng quan của phòng thực hành.</p></div><div className="mt-4 grid gap-3 md:grid-cols-2">{resources.filter((resource: any) => resource.type === 'simulation').map((resource: any) => <div key={resource.id} className="rounded-xl border border-slate-200 p-4"><h4 className="font-bold text-slate-900">{resource.title}</h4><p className="mt-1 text-sm text-slate-500">{resource.note}</p><a className="mt-3 inline-flex text-sm font-bold text-sky-800 hover:underline" href={resource.url} target="_blank" rel="noreferrer">Mở mô phỏng ↗</a></div>)}</div></div>
              </div>}
              {active === 'measurement' && <MeasurementDashboard />}
              {active === 'pencil' && <PencilCircumference />}
              {active === 'stone' && <StoneVolume />}
              {active === 'table' && <TableLength />}
              {active === 'bowl' && <BowlCircumference />}
              {active === 'khtn7' && <Khtn7Practice />}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
