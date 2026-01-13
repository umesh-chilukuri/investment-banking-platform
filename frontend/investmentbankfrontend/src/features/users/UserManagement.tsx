import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { createUser, fetchUsers, updateUserStatus } from "./userSlice";
import type { CreateUserRequest } from "./userTypes";
import { useEffect } from "react";
import ErrorAlert from "../../components/common/ErrorAlert";
import SuccessAlert from "../../components/common/SuccessAlert";
import Loader from "../../components/common/Loader";

const UserManagement = () => {
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset } = useForm<CreateUserRequest>({
    defaultValues: {
      role: "USER",
    },
  });

  const { users, loading, error, successMessage } = useAppSelector(
    (state) => state.users
  );

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (successMessage) {
      reset();
      // Refresh user list after successful creation
      dispatch(fetchUsers());
    }
  }, [successMessage, reset, dispatch]);

  const onSubmit = (data: CreateUserRequest) => {
    dispatch(createUser(data));
  };

  const handleToggleStatus = (userId: string, currentStatus: boolean) => {
    dispatch(updateUserStatus({ userId, active: !currentStatus }))
      .unwrap()
      .then(() => {
        dispatch(fetchUsers());
      });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">User Management</h2>

      {error && <ErrorAlert message={error} />}
      {successMessage && <SuccessAlert message={successMessage} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create User Form */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Create New User</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Username
              </label>
              <input
                {...register("username", { required: true })}
                placeholder="Username"
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                {...register("email", { 
                  required: true,
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                type="email"
                placeholder="Email"
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                {...register("password", { 
                  required: true,
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters"
                  }
                })}
                type="password"
                placeholder="Password"
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                {...register("role")}
                className="w-full p-2 border rounded"
              >
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
            >
              {loading ? "Creating..." : "Create User"}
            </button>
          </form>
        </div>

        {/* User List */}
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">All Users</h3>
          
          {loading && users.length === 0 ? (
            <Loader />
          ) : users.length === 0 ? (
            <p className="text-gray-500">No users found</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="border rounded p-4 flex justify-between items-center"
                >
                  <div className="flex-1">
                    <p className="font-semibold">{user.username}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <div className="flex gap-2 mt-1">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          user.role === "ADMIN"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {user.role}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          user.active
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {user.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggleStatus(user.id, user.active)}
                    disabled={loading}
                    className={`px-3 py-1 rounded text-sm ${
                      user.active
                        ? "bg-red-100 text-red-700 hover:bg-red-200"
                        : "bg-green-100 text-green-700 hover:bg-green-200"
                    } disabled:opacity-50`}
                  >
                    {user.active ? "Deactivate" : "Activate"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
