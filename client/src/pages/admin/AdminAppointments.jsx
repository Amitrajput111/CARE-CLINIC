import React, { useState, useEffect } from 'react';
import {
  CalendarDays,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Eye,
  Phone,
  User,
  MapPin
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { formatCurrencyINR, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const AdminAppointments = () => {
  const { addToast } = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      if (dateFilter) params.date = dateFilter;

      const res = await adminService.getAppointments(params);
      setAppointments(res.appointments || []);
    } catch (err) {
      addToast('Failed to load appointments.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchAppointments, 300);
    return () => clearTimeout(timer);
  }, [statusFilter, search, dateFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      await adminService.updateAppointmentStatus(id, { status: newStatus });
      addToast(`Appointment updated to ${newStatus}.`, 'success');
      fetchAppointments();
      if (selectedAppointment && selectedAppointment._id === id) {
        setSelectedAppointment((prev) => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      addToast('Failed to update status', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Appointments Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review patient bookings, mark consultations complete, or reschedule.
          </p>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <Card className="p-4 border border-slate-200 shadow-soft">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by Patient name, phone, or Booking ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
            >
              <option value="all">All Booking Statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="rescheduled">Rescheduled</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            {dateFilter && (
              <button
                onClick={() => setDateFilter('')}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 shrink-0"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </Card>

      {/* Appointments Table */}
      <Card className="border border-slate-200 shadow-soft overflow-hidden">
        {loading ? (
          <LoadingSpinner text="Fetching appointments..." />
        ) : appointments.length === 0 ? (
          <EmptyState
            icon={CalendarDays}
            title="No appointments found"
            description="No bookings match your current filter parameters."
            actionText="Clear Filters"
            onAction={() => {
              setSearch('');
              setStatusFilter('all');
              setDateFilter('');
            }}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-b border-slate-200">
                <tr>
                  <th className="py-3.5 px-4">Booking ID</th>
                  <th className="py-3.5 px-4">Patient Info</th>
                  <th className="py-3.5 px-4">Consultant & OPD</th>
                  <th className="py-3.5 px-4">Date & Slot</th>
                  <th className="py-3.5 px-4">Fee</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {appointments.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/80">
                    <td className="py-3.5 px-4 font-mono font-bold text-teal-900">
                      {app.bookingId}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 text-sm">{app.patientName}</div>
                      <div className="text-slate-500 text-[11px]">{app.patientPhone}</div>
                      <div className="text-slate-400 text-[10px]">{app.patientEmail}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{app.doctor?.name}</div>
                      <div className="text-teal-800 text-[11px]">{app.doctor?.specialty}</div>
                      <div className="text-slate-400 text-[10px]">{app.doctor?.opdRoom}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">
                        {formatDate(app.appointmentDate)}
                      </div>
                      <div className="text-teal-900 font-bold text-[11px]">
                        {app.appointmentTime}
                      </div>
                      <span className="text-[10px] uppercase text-slate-400">
                        {app.consultationType}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {formatCurrencyINR(app.fee)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusBadgeColor(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedAppointment(app)}
                        className="p-1.5 text-slate-500 hover:text-teal-800 hover:bg-slate-100 rounded-lg transition"
                        title="View Full Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {app.status === 'confirmed' && (
                        <>
                          <button
                            disabled={updatingId === app._id}
                            onClick={() => handleStatusChange(app._id, 'completed')}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                            title="Mark as Completed"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            disabled={updatingId === app._id}
                            onClick={() => handleStatusChange(app._id, 'cancelled')}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Cancel Appointment"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Appointment Detail Drawer Modal */}
      <Modal
        isOpen={!!selectedAppointment}
        onClose={() => setSelectedAppointment(null)}
        title={`Appointment: ${selectedAppointment?.bookingId}`}
        subtitle="Complete patient consultation record"
      >
        {selectedAppointment && (
          <div className="space-y-6 text-xs">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span
                className={`px-3 py-1 rounded-full font-bold uppercase border ${getStatusBadgeColor(
                  selectedAppointment.status
                )}`}
              >
                {selectedAppointment.status}
              </span>
              <span className="font-black text-sm text-slate-900">
                Fee: {formatCurrencyINR(selectedAppointment.fee)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="font-semibold text-slate-400 uppercase">Patient Information</span>
                <p className="font-bold text-slate-900 text-sm">{selectedAppointment.patientName}</p>
                <p className="text-slate-600">{selectedAppointment.patientPhone}</p>
                <p className="text-slate-600">{selectedAppointment.patientEmail}</p>
                <p className="text-slate-500">
                  {selectedAppointment.patientAge ? `${selectedAppointment.patientAge} Years, ` : ''}
                  {selectedAppointment.patientGender}
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-semibold text-slate-400 uppercase">Consulting Specialist</span>
                <p className="font-bold text-slate-900 text-sm">{selectedAppointment.doctor?.name}</p>
                <p className="text-teal-800 font-semibold">{selectedAppointment.doctor?.specialty}</p>
                <p className="text-slate-500">{selectedAppointment.doctor?.opdRoom}</p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl space-y-1">
              <span className="font-semibold text-slate-400 uppercase">Schedule</span>
              <p className="font-bold text-slate-800 text-sm">
                {formatDate(selectedAppointment.appointmentDate)} at {selectedAppointment.appointmentTime}
              </p>
            </div>

            {selectedAppointment.symptoms && (
              <div>
                <span className="font-semibold text-slate-400 uppercase block mb-1">
                  Reported Symptoms / Chief Concern
                </span>
                <p className="p-3 bg-slate-50 rounded-xl text-slate-700 leading-relaxed">
                  {selectedAppointment.symptoms}
                </p>
              </div>
            )}

            {/* Quick Status Modifiers */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleStatusChange(selectedAppointment._id, 'cancelled')}
              >
                Mark Cancelled
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700"
                onClick={() => handleStatusChange(selectedAppointment._id, 'completed')}
              >
                Mark Consult Completed
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
