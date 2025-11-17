'use client';

import { useState } from 'react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('pending');

  const pendingDocuments = [
    { id: 1, name: 'หนังสือเวียนกำหนดกิจกรรม', officer: 'ร.ต.สมหญิง', date: '2025-11-08' },
    { id: 2, name: 'รายงานพิเศษ', officer: 'ร.ต.วินัย', date: '2025-11-08' },
  ];

  const users = [
    { id: 1, name: 'ร.ต.สมชาย', role: 'Officer', status: 'ใช้งาน' },
    { id: 2, name: 'ร.ต.สมศรี', role: 'Officer', status: 'ใช้งาน' },
    { id: 3, name: 'สารวัต ปรีชา', role: 'Admin', status: 'ใช้งาน' },
    { id: 4, name: 'ร.ต.สมหญิง', role: 'Officer', status: 'ปิดใช้งาน' },
  ];

  const systemLogs = [
    { time: '14:30', user: 'ร.ต.สมชาย', action: 'LOGIN', status: '✓' },
    { time: '13:15', user: 'สารวัต ปรีชา', action: 'APPROVE_DOC', status: '✓' },
    { time: '12:45', user: 'ร.ต.สมศรี', action: 'UPLOAD_DOC', status: '✓' },
    { time: '12:00', user: 'ร.ต.สมหญิง', action: 'LOGOUT', status: '✓' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-sky-600 rounded-2xl flex items-center justify-center text-4xl shadow-lg mx-auto">
              ⚙️
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-sky-600 bg-clip-text text-transparent">
            แผงควบคุมผู้ดูแลระบบ
          </h1>
          <p className="text-lg text-gray-700">จัดการและควบคุมระบบเอกสาร</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8 p-2">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex-1 px-6 py-4 font-semibold rounded-xl transition-all duration-300 ${
                activeTab === 'pending'
                  ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <div className="text-2xl mb-1">📋</div>
              <div>รอการอนุมัติ</div>
              <div className="text-sm opacity-80">({pendingDocuments.length})</div>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 px-6 py-4 font-semibold rounded-xl transition-all duration-300 ${
                activeTab === 'users'
                  ? 'bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <div className="text-2xl mb-1">👥</div>
              <div>จัดการผู้ใช้</div>
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`flex-1 px-6 py-4 font-semibold rounded-xl transition-all duration-300 ${
                activeTab === 'logs'
                  ? 'bg-gradient-to-br from-blue-400 to-blue-500 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <div className="text-2xl mb-1">📊</div>
              <div>บันทึก Log</div>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 px-6 py-4 font-semibold rounded-xl transition-all duration-300 ${
                activeTab === 'settings'
                  ? 'bg-gradient-to-br from-slate-500 to-slate-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-600 hover:bg-blue-50'
              }`}
            >
              <div className="text-2xl mb-1">🔧</div>
              <div>ตั้งค่าระบบ</div>
            </button>
          </div>
        </div>

        {/* Tab Content - Pending Approval */}
        {activeTab === 'pending' && (
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">📋 เอกสารรอการอนุมัติ</h2>
              <div className="text-sm text-gray-500 bg-blue-50 px-4 py-2 rounded-full font-medium">
                ทั้งหมด {pendingDocuments.length} รายการ
              </div>
            </div>
            {pendingDocuments.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-50 to-sky-50 border-b-2 border-blue-200">
                      <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">#</th>
                      <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">ชื่อเอกสาร</th>
                      <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">ผู้มอบฝาก</th>
                      <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">วันที่</th>
                      <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">การกระทำ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingDocuments.map((doc) => (
                      <tr key={doc.id} className="border-b border-blue-50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent transition-all duration-200">
                        <td className="px-8 py-5 text-gray-700 font-semibold">{doc.id}</td>
                        <td className="px-8 py-5 text-gray-900 font-semibold text-lg">{doc.name}</td>
                        <td className="px-8 py-5 text-gray-700 font-medium">{doc.officer}</td>
                        <td className="px-8 py-5 text-gray-700 font-medium">{doc.date}</td>
                        <td className="px-8 py-5">
                          <div className="flex gap-2">
                            <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg text-sm font-semibold transition-all transform hover:scale-105">
                              ✓ อนุมัติ
                            </button>
                            <button className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:shadow-lg text-sm font-semibold transition-all transform hover:scale-105">
                              ✕ ปฏิเสธ
                            </button>
                            <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg text-sm font-semibold transition-all transform hover:scale-105">
                              👁️ ดู
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-gray-500 text-lg">ไม่มีเอกสารรอการอนุมัติ</p>
              </div>
            )}
          </div>
        )}

        {/* Tab Content - Users */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">👥 จัดการผู้ใช้</h2>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-lg font-semibold transition-all transform hover:scale-105">
                + เพิ่มผู้ใช้ใหม่
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-50 to-sky-50 border-b-2 border-blue-200">
                    <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">ชื่อ</th>
                    <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">บทบาท</th>
                    <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">สถานะ</th>
                    <th className="px-8 py-4 text-left text-gray-900 font-bold text-lg">การกระทำ</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-blue-50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent transition-all duration-200">
                      <td className="px-8 py-5 text-gray-900 font-semibold text-lg">{user.name}</td>
                      <td className="px-8 py-5">
                        <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-900 rounded-full text-sm font-bold">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <span
                          className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold ${
                            user.status === 'ใช้งาน'
                              ? 'bg-gradient-to-r from-green-100 to-green-200 text-green-900'
                              : 'bg-gradient-to-r from-red-100 to-red-200 text-red-900'
                          }`}
                        >
                          <span className={`w-2 h-2 rounded-full mr-2 ${user.status === 'ใช้งาน' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex gap-2">
                          <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg text-sm font-semibold transition-all transform hover:scale-105">
                            ✏️ แก้ไข
                          </button>
                          <button className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:shadow-lg text-sm font-semibold transition-all transform hover:scale-105">
                            ✕ ลบ
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Content - Logs */}
        {activeTab === 'logs' && (
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">📊 บันทึก Log ระบบ</h2>
              <div className="text-sm text-gray-500 bg-blue-50 px-4 py-2 rounded-full font-medium">
                อัพเดทแบบ Real-time
              </div>
            </div>
            <div className="space-y-4">
              {systemLogs.map((log, idx) => (
                <div key={idx} className="flex items-center gap-6 p-6 border-2 border-blue-100 rounded-2xl hover:shadow-lg hover:border-blue-300 transition-all duration-200 bg-gradient-to-r from-white to-blue-50">
                  <div className="text-base font-mono text-gray-700 font-bold min-w-fit bg-blue-100 px-4 py-2 rounded-lg">
                    {log.time}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-bold text-lg">{log.user}</p>
                    <p className="text-gray-600 text-sm font-medium mt-1">{log.action}</p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {log.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content - Settings */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-3xl shadow-xl p-10 border border-blue-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">🔧 ตั้งค่าระบบ</h2>
            <div className="space-y-8">
              <div>
                <label className="block text-base font-bold text-gray-900 mb-3">ชื่อสถาบัน</label>
                <input
                  type="text"
                  defaultValue="ฝ่ายระเบียนวินัย สำนักงานตำรวจแห่งชาติ"
                  className="w-full px-6 py-4 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 text-gray-900 font-medium transition-all"
                />
              </div>
              <div>
                <label className="block text-base font-bold text-gray-900 mb-3">จำนวนวันเก็บเอกสาร</label>
                <input
                  type="number"
                  defaultValue="365"
                  className="w-full px-6 py-4 border-2 border-blue-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 text-gray-900 font-medium transition-all"
                />
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-sky-50 p-6 rounded-2xl border-2 border-blue-100">
                <label className="flex items-center gap-4 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-6 h-6 rounded accent-blue-500" />
                  <span className="text-gray-900 font-semibold text-lg">เปิดใช้งานการแจ้งเตือนทาง Email</span>
                </label>
              </div>
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:shadow-xl font-bold text-lg transition-all transform hover:scale-105">
                💾 บันทึกการตั้งค่า
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}