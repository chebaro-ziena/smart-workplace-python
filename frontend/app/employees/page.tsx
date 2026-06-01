"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { getEmployees } from "@/services/employees";
import DeleteButton from "@/components/ui/DeleteButton";
import { getDecodedToken } from "@/lib/auth";

export default function EmployeesPage() {
  const router = useRouter();
  const [employees, setEmployees] = useState<any[]>([]);

  useEffect(() => {
    const decoded = getDecodedToken();
    if (!decoded || decoded.role !== "admin") {
      router.push("/dashboard");
      return;
    }

    const fetchEmployees = async () => {
      const data = await getEmployees();
      setEmployees(data);
    };

    fetchEmployees();
  }, [router]);

  const handleDeleted = (userId: number) => {
    setEmployees((prev) => prev.filter((e) => e.id !== userId));
  };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-6">Employees</h1>

      <div className="bg-slate-800 p-6 rounded-xl">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-slate-700">
              <th className="pb-3">Name</th>
              <th className="pb-3">Email</th>
              <th className="pb-3">Role</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee: any) => (
              <tr key={employee.id} className="border-b border-slate-700">
                <td className="py-3">{employee.name}</td>
                <td className="py-3">{employee.email}</td>
                <td className="py-3 capitalize">{employee.role}</td>
                <td className="py-3">
                  <DeleteButton userId={employee.id} onDeleted={handleDeleted} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
