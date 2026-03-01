export interface UserAvatar {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface TaskFormValues {
  context: string;
  assignToTeam: boolean;
  executors: string[];
  routineTask: boolean;
  routineDetails?: {
    routineTitle?: string;
    periodicity?: string;
    description?: string;
  };
  dueDate?: string;
  topic: string;
  tags: string[];
  files?: File[];
}
