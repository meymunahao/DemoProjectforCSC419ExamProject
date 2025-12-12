import type { User, UpdateProfilePayload } from "../types";

// Mock Data matching the GET /api/profile response [cite: 25]
let mockDb: User = {
  id: 1,
  username: "Project Manager Muna",
  bio: "Building cool things.",
  mood: "Focused"
};

// Simulate GET /api/profile
export const getProfile = async (): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...mockDb });
    }, 500); // Fake network delay
  });
};

// Simulate PUT /api/profile
export const updateProfile = async (data: UpdateProfilePayload): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Update the local mock DB
      mockDb = { ...mockDb, ...data };
      resolve({ ...mockDb });
    }, 1000); // Simulate "Saving..." delay [cite: 59]
  });
};