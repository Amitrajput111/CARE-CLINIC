import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Users,
  Package,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  IndianRupee,
  MessageSquare
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatCurrencyINR, formatDate, getStatusBadgeColor } from '../../utils/formatters';

export const AdminOverview = () => {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await adminService.getStats();
        setStatsData(res);
      } catch (err) {
        console.error('Failed to load admin stats', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Aggregating clinic performance metrics..." />;
  }

  const stats = statsData?.stats || {};
  const recentAppointments = statsData?.recentAppointments || [];

  const cards = [
    {
      title: 'Total Appointments',
      value: stats.totalAppointments || 0,
      icon: CalendarDays,
      color: 'teal',
      sub: 'All time bookings'
    },
    {
      title: "Today's OPD Appointments",
      value: stats.todayAppointments || 0,
      icon: Clock,
      color: 'emerald',
      sub: 'Scheduled for today'
    },
    {
      title: 'Active Clinical Doctors',
      value: stats.activeDoctors || 0,
      icon: Users,
      color: 'blue',
      sub: 'On active roster'
    },
    {
      title: 'Estimated OPD Revenue',
      value: formatCurrencyINR(stats.totalRevenue || 0),
      icon: IndianRupee,
      color: 'amber',
      sub: 'Confirmed / Completed visits'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Clinic Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time outpatient flow, scheduling, and diagnostic package metrics.
          </p>
        </div>

        <div className="flex gap-2">
          <Link to="/admin/appointments">
            <Button variant="primary" size="sm" icon={CalendarDays}>
              Manage Appointments
            </Button>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c, i) => (
          <Card key={i} className="p-5 border border-slate-200 shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {c.title}
              </span>
              <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center">
                <c.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">{c.value}</div>
            <p className="text-xs text-slate-400 mt-1 font-medium">{c.sub}</p>
          </Card>
        ))}
      </div>

      {/* Recent Bookings Feed */}
      <Card className="p-6 border border-slate-200 shadow-soft space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Recent OPD Appointments</h3>
          <Link
            to="/admin/appointments"
            className="text-xs font-bold text-teal-800 hover:underline inline-flex items-center gap-1"
          >
            <span>View all</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase border-y border-slate-200">
              <tr>
                <th className="py-3 px-4">Booking ID</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Doctor</th>
                <th className="py-3 px-4">Schedule</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {recentAppointments.map((app) => (
                <tr key={app._id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-4 font-mono font-bold text-teal-900">{app.bookingId}</td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{app.patientName}</div>
                    <div className="text-slate-400 text-[11px]">{app.patientPhone}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900">{app.doctor?.name}</div>
                    <div className="text-slate-400 text-[11px]">{app.doctor?.specialty}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div>{formatDate(app.appointmentDate)}</div>
                    <div className="text-slate-500 font-bold text-[11px]">{app.appointmentTime}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getStatusBadgeColor(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
