// MOCKED — in-memory database replacement for mysql2 (no local MySQL in AI Studio)
const createSeedState = () => ({
  users: [
    { id: 1, username: "abel_xo", password: "xo" },
  ],
  discography: [
    {
      id: 1,
      title: "After Hours",
      album: "After Hours",
      coverimage: "https://i.pinimg.com/736x/10/b7/9b/10b79bedc2c5e449090428d6ebc1bc1f.jpg",
      release_year: "2020",
      description:
        "A six-minute nocturnal descent that pivots from haunting minimalism into an explosive synth-driven confession. The emotional centerpiece of the red-suit era.",
      created_by: "abel_xo",
      rating: 5,
      spotify_url: "https://open.spotify.com/track/2p8IUWQDrpjuFltbdgLOag",
    },
    {
      id: 2,
      title: "Blinding Lights",
      album: "After Hours",
      coverimage: "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Weeknd_-_After_Hours.png",
      release_year: "2019",
      description:
        "Relentless 1980s synthwave urgency paired with isolation and neon-lit longing. One of the defining pop records of its decade.",
      created_by: "abel_xo",
      rating: 5,
      spotify_url: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b",
    },
    {
      id: 3,
      title: "Wicked Games",
      album: "House of Balloons",
      coverimage: "https://upload.wikimedia.org/wikipedia/en/8/8b/The_Weeknd_-_House_of_Balloons.png",
      release_year: "2011",
      description:
        "The blueprint of dark alternative R&B—raw vocals echoing over cavernous guitars and confessions whispered after midnight.",
      created_by: "abel_xo",
      rating: 5,
      spotify_url: "https://open.spotify.com/track/00NAQYOP4AmWR549nnYjZu",
    },
    {
      id: 4,
      title: "Less Than Zero",
      album: "Dawn FM",
      coverimage: "https://upload.wikimedia.org/wikipedia/en/b/b9/The_Weeknd_-_Dawn_FM.png",
      release_year: "2022",
      description:
        "Bittersweet euphoria disguised as a stadium-ready new-wave anthem—an unforgettable closing chapter to Dawn FM.",
      created_by: "abel_xo",
      rating: 5,
      spotify_url: "https://open.spotify.com/track/2D4dV2CX617vD4v203h2yR",
    },
  ],
  comments: [
    {
      id: 1,
      song_id: 1,
      username: "XO_Vibe_99",
      comment_text: "That beat drop around the two-minute mark still gives me chills.",
      created_at: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 2,
      song_id: 2,
      username: "Starboy_Noir",
      comment_text: "Peak synth production. Timeless track.",
      created_at: new Date(Date.now() - 1800000).toISOString(),
    },
  ],
  global_chat: [
    {
      id: 1,
      username: "XO_Worldwide",
      message: "Welcome to the After Hours Archive.",
      created_at: new Date(Date.now() - 120000).toISOString(),
    },
    {
      id: 2,
      username: "Dawn_FM_Radio",
      message: "103.5 Dawn FM—keeping the nocturnal frequency alive.",
      created_at: new Date(Date.now() - 60000).toISOString(),
    },
  ],
  nextIds: {
    users: 2,
    discography: 5,
    comments: 3,
    global_chat: 3,
  },
});

function getStore() {
  if (!globalThis.__weekndMockDb) {
    globalThis.__weekndMockDb = createSeedState();
  }
  return globalThis.__weekndMockDb;
}

const promiseClient = {
  async query(sql, params = []) {
    const store = getStore();
    const normalized = sql.trim().replace(/\s+/g, " ").toLowerCase();

    // AUTH
    if (normalized.startsWith("select * from users where username = ? and password = ?")) {
      const [username, password] = params;
      const rows = store.users.filter(
        (u) => u.username === username && u.password === password
      );
      return [rows, []];
    }

    if (normalized.startsWith("insert into users")) {
      const [username, password] = params;
      if (store.users.some((u) => u.username === username)) {
        throw new Error("Duplicate entry for username");
      }
      const id = store.nextIds.users++;
      store.users.push({ id, username, password });
      return [{ insertId: id, affectedRows: 1 }, []];
    }

    // GLOBAL CHAT
    if (normalized.startsWith("select * from global_chat")) {
      const rows = [...store.global_chat]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 20);
      return [rows, []];
    }

    if (normalized.startsWith("insert into global_chat")) {
      const [username, message] = params;
      const id = store.nextIds.global_chat++;
      store.global_chat.push({
        id,
        username,
        message,
        created_at: new Date().toISOString(),
      });
      return [{ insertId: id, affectedRows: 1 }, []];
    }

    // COMMENTS
    if (normalized.startsWith("select * from comments where song_id = ?")) {
      const [songId] = params;
      const rows = store.comments
        .filter((c) => String(c.song_id) === String(songId))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return [rows, []];
    }

    if (normalized.startsWith("insert into comments")) {
      const [songId, username, commentText] = params;
      const id = store.nextIds.comments++;
      store.comments.push({
        id,
        song_id: songId,
        username,
        comment_text: commentText,
        created_at: new Date().toISOString(),
      });
      return [{ insertId: id, affectedRows: 1 }, []];
    }

    // DISCOGRAPHY
    if (normalized.startsWith("select * from discography")) {
      const rows = [...store.discography].sort((a, b) => b.id - a.id);
      return [rows, []];
    }

    if (normalized.startsWith("insert into discography")) {
      const [
        title,
        album,
        coverimage,
        release_year,
        description,
        created_by,
        rating,
        spotify_url,
      ] = params;
      const id = store.nextIds.discography++;
      store.discography.push({
        id,
        title,
        album,
        coverimage,
        release_year,
        description,
        created_by,
        rating: Number(rating) || 5,
        spotify_url,
      });
      return [{ insertId: id, affectedRows: 1 }, []];
    }

    if (normalized.startsWith("update discography set")) {
      const [
        title,
        album,
        coverimage,
        release_year,
        description,
        rating,
        spotify_url,
        id,
        username,
      ] = params;
      const idx = store.discography.findIndex(
        (item) => String(item.id) === String(id) && item.created_by === username
      );
      if (idx === -1) {
        return [{ affectedRows: 0 }, []];
      }
      store.discography[idx] = {
        ...store.discography[idx],
        title,
        album,
        coverimage,
        release_year,
        description,
        rating: Number(rating) || 5,
        spotify_url,
      };
      return [{ affectedRows: 1 }, []];
    }

    if (normalized.startsWith("delete from discography")) {
      const [id, username] = params;
      const before = store.discography.length;
      store.discography = store.discography.filter(
        (item) => !(String(item.id) === String(id) && item.created_by === username)
      );
      const affectedRows = before - store.discography.length;
      return [{ affectedRows }, []];
    }

    return [[], []];
  },
};

export const mysqlPool = {
  promise: () => promiseClient,
};