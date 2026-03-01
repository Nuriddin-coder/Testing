import type { UserAvatar } from "../types/form";

const FAKE_USERS: UserAvatar[] = [
  {
    id: "1",
    name: "Абзалиева Нигора",
    avatarUrl: "https://i.pravatar.cc/150?u=1",
  },
  {
    id: "2",
    name: "Исроилов Равшан",
    avatarUrl: "https://i.pravatar.cc/150?u=2",
  },
  {
    id: "3",
    name: "Сатторов Бобур",
    avatarUrl: "https://i.pravatar.cc/150?u=3",
  },
  {
    id: "4",
    name: "Махмудов Тимур",
    avatarUrl: "https://i.pravatar.cc/150?u=4",
  },
];

const FAKE_TEAMS: UserAvatar[] = [
  {
    id: "t1",
    name: "Dream Team",
    avatarUrl: "https://ui-avatars.com/api/?name=DT&background=random",
  },
  {
    id: "t2",
    name: "Alpha Squad",
    avatarUrl: "https://ui-avatars.com/api/?name=AS&background=random",
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fakeApi = {
  fetchExecutors: async (
    query: string,
    isTeam: boolean,
  ): Promise<UserAvatar[]> => {
    await delay(3000);
    const lowerQuery = query.toLowerCase();
    const source = isTeam ? FAKE_TEAMS : FAKE_USERS;

    if (!query) return source;
    return source.filter((item) =>
      item.name.toLowerCase().includes(lowerQuery),
    );
  },
};
