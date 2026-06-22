import { useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

const ActivityLog = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await axiosClient.get("/api/v1/activity-logs");
        if (res.data.success) {
          setLogs(res.data.data || []);
        }
      } catch (err) {
        console.error("Gagal mengambil data log aktivitas", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const getActionBadge = (action: string) => {
    switch (action) {
      case "CREATE":
        return (
          <span className="bg-pop-cyan border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            CREATE
          </span>
        );
      case "UPDATE":
        return (
          <span className="bg-pop-yellow border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            UPDATE
          </span>
        );
      case "DELETE":
        return (
          <span className="bg-pop-red text-white border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            DELETE
          </span>
        );
      default:
        return (
          <span className="bg-gray-300 border-[2px] border-pop-dark px-2 py-1 font-bold text-xs shadow-brutal-sm">
            {action}
          </span>
        );
    }
  };

  return (
    <div className="card-brutal bg-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-heading font-bold text-pop-dark tracking-tight uppercase">
          🕵️‍♂️ Activity Logs (CCTV)
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="table-brutal">
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Pelaku (User)</th>
              <th className="text-center">Aksi</th>
              <th>Modul (Entitas)</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="p-6 text-center font-bold">
                  Memuat rekaman CCTV...
                </td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center font-bold">
                  Belum ada aktivitas yang terekam.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.ID} className="hover:bg-pop-bg transition-colors">
                  <td className="text-sm font-bold">
                    {new Date(log.CreatedAt).toLocaleString("id-ID")}
                  </td>
                  <td className="font-bold">{log.User?.Name || "System"}</td>
                  <td className="text-center">{getActionBadge(log.Action)}</td>
                  <td className="font-bold">{log.EntityType}</td>
                  <td className="text-sm">{log.Details}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLog;
