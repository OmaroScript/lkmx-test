import { GET, POST } from "@/app/api/users/route";
import * as usersRepo from "@/data/usersRepo";

jest.mock("@/data/usersRepo");
const mockedRepo = usersRepo as jest.Mocked<typeof usersRepo>;

describe("API /api/users", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("GET returns users list", async () => {
    mockedRepo.listUsers.mockResolvedValue([
      {
        id: 12,
        name: "Omar Hernandez",
        email: "ohernandeza@upiem.mx",
        created_at: "2026-01-01T00:00:00.000Z"
      },
      {
        id: 7,
        name: "José Ángel Hernández",
        email: "jose.angel@empresa.com.mx",
        created_at: "2026-01-01T00:00:00.000Z"
      }
    ]);

    const res = await GET();
    expect(res.status).toBe(200);

    const json = await res.json();
    expect(json.users).toHaveLength(2);
    expect(json.users[0].name).toBe("Omar Hernandez");
    expect(mockedRepo.listUsers).toHaveBeenCalledTimes(1);
  });

  it("GET returns 500 when repo fails", async () => {
    mockedRepo.listUsers.mockRejectedValue(new Error("no se pudo conectar a la BD"));

    const res = await GET();
    expect(res.status).toBe(500);

    const json = await res.json();
    expect(json.error).toBeTruthy();
  });

  it("POST validates required fields (400)", async () => {
    const req = new Request("http://localhost:3000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "" })
    });

    const res = await POST(req);
    expect(res.status).toBe(400);

    const json = await res.json();
    expect(json.error).toContain("required");
  });

  it("POST creates user (201)", async () => {
    mockedRepo.createUser.mockResolvedValue({
      id: 21,
      name: "Juan Carlos Ramírez",
      email: "juan.carlos@correo.com",
      created_at: "2026-01-01T00:00:00.000Z"
    });

    const req = new Request("http://localhost:3000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Juan Carlos Ramírez", email: "juan.carlos@correo.com" })
    });

    const res = await POST(req);
    expect(res.status).toBe(201);

    const json = await res.json();
    expect(json.user.id).toBe(21);
    expect(mockedRepo.createUser).toHaveBeenCalledWith({
      name: "Juan Carlos Ramírez",
      email: "juan.carlos@correo.com"
    });
  });

  it("POST returns 409 when email already exists", async () => {
    mockedRepo.createUser.mockRejectedValue(
      new Error("duplicate key value violates unique constraint users_email_key")
    );

    const req = new Request("http://localhost:3000/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Karla Montoya", email: "karla@upiem.mx" })
    });

    const res = await POST(req);
    expect(res.status).toBe(409);

    const json = await res.json();
    expect(json.error).toContain("Email");
  });
});
