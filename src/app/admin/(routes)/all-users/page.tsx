"use client";

import { useMemo, useState } from "react";
import { RoleBadge } from "@/app/_components/ui/RoleBadge";
import { Option, Select } from "@/app/_components/ui/Select";
import { IUser, Role } from "@/types";
import { role } from "@/constants/user";
import { EllipsisVertical, Users } from "lucide-react";
import { useAllUsers } from "@/providers/AllUsersContext";
import PagesTitle from "@/app/_components/ui/PagesTitle";
import Input from "@/app/_components/ui/Input";
import Loader from "@/components/ui/loader";
import ViewProfile from "../../_components/users/ViewProfile";
import EditProfile from "../../_components/users/EditProfile";
import ChangeRole from "../../_components/users/ChangeRole";
import CreateAccount from "../../_components/users/CreateAccount";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Page = () => {
  const { allUsers, loading } = useAllUsers();
  const [search, setSearch] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<"all" | Role>("all");

  const [viewProfile, setViewProfile] = useState<IUser | null>(null);
  const [editProfile, setEditProfile] = useState<IUser | null>(null);
  const [changeRole, setChangeRole] = useState<IUser | null>(null);
  const [createAccOpen, setCreateAccOpen] = useState<IUser | null>(null);

  const filteredUsers = useMemo(() => {
    return allUsers.filter((user) => {
      const keyword = search.toLowerCase();

      const matchSearch =
        user.fullName.toLowerCase().includes(keyword) ||
        user.username.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword);

      const matchRole = roleFilter === "all" ? true : user.role === roleFilter;

      return matchSearch && matchRole;
    });
  }, [allUsers, search, roleFilter]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-85px)]">
        <Loader />
      </div>
    );
  }

  return (
    <main className="space-y-4 pb-4">
      {/* Page heading */}
      <PagesTitle
        title="All Users"
        description="Manage ABF all Users information."
      />

      <section className="sm:flex justify-between items-center space-x-2 space-y-2">
        {/* Total Users */}
        <div className="flex items-center gap-1.5">
          <Users />
          <strong>{allUsers.length}</strong>
          <p className="text-sm">Users</p>
        </div>

        {/* Filters */}
        <div className="sm:flex items-center gap-4">
          <Input
            type="text"
            placeholder="Search by name, username or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="md:max-w-90 lg:min-w-90"
          />

          <Select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as "all" | Role)}
            className="md:max-w-50 md:min-w-40"
          >
            <Option value="all">All Roles</Option>
            {role.map((r) => (
              <Option key={r} value={r}>
                {r}
              </Option>
            ))}
          </Select>
        </div>
      </section>

      <section className="border rounded-xl overflow-hidden">
        <table className="w-full table-fixed">
          <thead className="h-12 bg-primary">
            <tr>
              <th className="border-x w-1/20">#</th>
              <th className="border-x w-5/20">Name</th>
              <th className="border-x w-4/20 hidden sm:table-cell md:hidden lg:table-cell">
                Username
              </th>
              <th className="border-x w-5/20 hidden xl:table-cell">Email</th>
              <th className="border-x w-3/20 hidden lg:table-cell">Role</th>
              <th className="border-s w-2/20">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredUsers.map((user, i) => (
              <tr
                key={user._id}
                className="h-10 border-t text-center even:bg-muted-foreground/5 hover:text-accent"
              >
                <td className="px-2 border-x">{i + 1}</td>
                <td className="px-2 border-x text-start">{user.fullName}</td>
                <td className="px-2 border-x text-start hidden sm:table-cell md:hidden lg:table-cell">
                  {user.username}
                </td>
                <td className="px-2 border-x text-start hidden xl:table-cell">
                  {user.email}
                </td>
                <td className="px-2 border-x hidden lg:table-cell">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-2 border-x">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="cursor-pointer">
                      <EllipsisVertical />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="p-1.5 min-w-37"
                      align="center"
                    >
                      <DropdownMenuItem onClick={() => setViewProfile(user)}>
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setEditProfile(user)}>
                        Edit Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setChangeRole(user)}>
                        Change Role
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => setCreateAccOpen(user)}>
                        Create Account
                      </DropdownMenuItem>
                      <DropdownMenuItem disabled>Delete User</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ====== All action Dialog components here ====== */}
      <ViewProfile
        title="User"
        open={!!viewProfile}
        onClose={() => setViewProfile(null)}
        user={viewProfile}
      />
      <EditProfile
        title="User"
        open={!!editProfile}
        onClose={() => setEditProfile(null)}
        user={editProfile}
      />
      <ChangeRole
        title="User"
        open={!!changeRole}
        onClose={() => setChangeRole(null)}
        user={changeRole}
      />
      <CreateAccount
        open={!!createAccOpen}
        onClose={() => setCreateAccOpen(null)}
        user={createAccOpen}
      />
    </main>
  );
};

export default Page;
