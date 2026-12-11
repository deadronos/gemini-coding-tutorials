/*

Build a type-safe API Payload Validator & Partial State Patcher using Type Predicates (value is T), unknown narrowing, and built-in Utility Types (Partial, Omit, Record).

Requirements
Define a UserProfile interface:

TypeScript
interface UserProfile {
  readonly id: string;
  username: string;
  email: string;
  role: "admin" | "member" | "guest";
}
Define a type UserUpdatePatch using Partial and Omit so callers can update any subset of username, email, or role, while making id unpatchable at compile time.

Write a custom type guard isUserProfile(raw: unknown): raw is UserProfile that safely validates an unknown JSON payload at runtime (checking non-null object, string types for id, username, email, and valid literal union membership for role).

Write a pure update function applyUserPatch(user: UserProfile, patch: UserUpdatePatch): UserProfile that returns a new merged UserProfile without mutating user.

Write indexUsersByRole(users: readonly UserProfile[]): Record<UserProfile["role"], UserProfile[]> that buckets valid users under "admin", "member", and "guest" keys (always initializing all three role arrays).

Starter Code
TypeScript
interface UserProfile {
  readonly id: string;
  username: string;
  email: string;
  role: "admin" | "member" | "guest";
}

// 1. Define UserUpdatePatch using Omit & Partial
type UserUpdatePatch = never; // replace this

// 2. Implement runtime type predicate
function isUserProfile(raw: unknown): raw is UserProfile {
  return false;
}

// 3. Implement immutable patcher
function applyUserPatch(user: UserProfile, patch: UserUpdatePatch): UserProfile {
  return user;
}

// 4. Implement Record role indexer
function indexUsersByRole(users: readonly UserProfile[]): Record<UserProfile["role"], UserProfile[]> {
  return { admin: [], member: [], guest: [] };
}

// Test data (simulating untrusted API response)
const rawPayloads: unknown[] = [
  { id: "u1", username: "ada", email: "ada@example.com", role: "admin" },
  { id: "u2", username: "linus", email: "linus@example.com", role: "superuser" }, // invalid role
  { id: 123, username: "broken" }, // invalid id & missing fields
  null,
];

const validUsers = rawPayloads.filter(isUserProfile);
const patchedAda = applyUserPatch(validUsers[0], { role: "member", email: "ada@new.dev" });
console.log(indexUsersByRole([patchedAda]));
Bonus Constraint
Avoid any and type assertions (as) inside isUserProfile—use typeof, in, and Record<string, unknown> narrowing (or property checks) so TypeScript verifies your runtime checks itself.

*/

import { useState, useEffect } from "react";

interface UserProfile {
  readonly id: string;
  username: string;
  email: string;
  role: "admin" | "member" | "guest";
}

// 1. Define UserUpdatePatch using Omit & Partial
type UserUpdatePatch = Partial<Omit<UserProfile, "id">>;

// 2. Implement runtime type predicate

function isUserProfile(raw:unknown):raw is UserProfile {
  if (raw == null || typeof raw !== "object") return false;
  const rawAsRecord = raw as Record<string, unknown>;
  if (
    typeof rawAsRecord.id !== "string" ||
    typeof rawAsRecord.username !== "string" ||
    typeof rawAsRecord.email !== "string" ||
    typeof rawAsRecord.role !== "string"
  ) {
    return false;
  }
  return rawAsRecord.role === "admin" || rawAsRecord.role === "member" || rawAsRecord.role === "guest";
}

// 3. Implement immutable patcher
function applyUserPatch(user: UserProfile, patch: UserUpdatePatch): UserProfile {
  return { ...user, ...patch };
}

// 4. Implement Record role indexer
function indexUsersByRole(users: readonly UserProfile[]): Record<UserProfile["role"], UserProfile[]> {
  const result : Record<UserProfile["role"], UserProfile[]> = { admin: [], member: [], guest: [] };
  if (users.length === 0) return result;
  for(const user of users){
    if (user.role === "admin") {
        result.admin.push(user);
    } else if (user.role === "member") {
        result.member.push(user);
    } else if (user.role === "guest") {
        result.guest.push(user);
    }
  }
  return result;
}

// Test data
const rawPayloads: unknown[] = [
  { id: "u1", username: "ada", email: "ada@example.com", role: "admin" },
  { id: "u2", username: "linus", email: "linus@example.com", role: "superuser" }, // invalid role
  { id: 123, username: "broken" }, // invalid id & missing fields
  null,
];

function Challenge4Component() {
    const [validUsers, setValidUsers] = useState<UserProfile[]>([]);
    const [patchedAda, setPatchedAda] = useState<UserUpdatePatch>({});
    const [indexedUsers, setIndexedUsers] = useState<Record<UserProfile["role"], UserProfile[]>>({ admin: [], member: [], guest: [] });

    function handleValidateUsers() {
        setValidUsers(rawPayloads.filter(isUserProfile));
    }

    useEffect(()=>{
        console.log("Valid users updated:", validUsers);
    }, [validUsers]);

    useEffect(()=>{
        console.log("Indexed users updated:", indexedUsers);
    }, [indexedUsers]);

    function handlePatchAda() {
        const ada = validUsers.find(user => user.username === "ada");
        if (ada) {
            const patch: UserUpdatePatch = { email: "ada@newdomain.com" };
            setPatchedAda(patch);
            setValidUsers(users => users.map(user => user.id === ada.id ? applyUserPatch(user, patch) : user));
        }
    }

    function handleIndexUsers() {
        setIndexedUsers(indexUsersByRole(validUsers));
    }

    return (
        <div>
            <h2>Challenge 4 Component</h2>
            <button onClick={handleValidateUsers}>Validate Users</button>
            <ul>
                {validUsers.map(user => (
                    <li key={user.id}>{user.username} ({user.role})</li>
                ))}
            </ul>
            <button onClick={handlePatchAda}>Patch Ada</button>
            {patchedAda.email && <p>Patched Ada's email to: {patchedAda.email}</p>}
            <button onClick={handleIndexUsers}>Index Users</button>
            <ul>
                {Object.entries(indexedUsers).map(([role, users]) => (
                    <li key={role}>
                        {role}:
                        <ul>
                            {users.map(user => (
                                <li key={user.id}>{user.username}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Challenge4Component;