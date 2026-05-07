# Keeping Your TypeScript DRY: How `Pick` and `Omit` Utility Types Eliminate Code Duplication

## Introduction

Every developer has experienced it, you define a large, comprehensive interface for your data model, and then you immediately need a slightly different version of it. Maybe a form only needs a few fields, or an API response should omit sensitive data. The wrong solution is to copy-paste the interface and tweak it. Before long, your codebase is littered with near-identical type definitions that drift out of sync every time the master interface changes.

TypeScript's built-in utility types `Pick` and `Omit` solve this problem elegantly. They let you derive focused, specialized "slices" of a master interface without repeating a single property definition keeping your code **DRY (Don't Repeat Yourself)** and your types always in sync.

---

## The Problem: Interface Duplication in the Real World

Imagine you're building a user management system. You start with a comprehensive `User` interface:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "editor" | "viewer";
  createdAt: Date;
  updatedAt: Date;
}
```

Now consider these common scenarios:

- A **registration form** needs only `name`, `email`, and `passwordHash`.
- A **public profile API response** should never expose `passwordHash` or internal timestamps.
- An **admin panel update form** needs `name`, `email`, and `role` but not `id` or timestamps.

The naive approach is to create three separate interfaces by hand, duplicating field definitions. If you ever rename `email` to `emailAddress` in `User`, you now have four places to update instead of one and the compiler won't warn you about the forgotten ones.

---

## `Pick<Type, Keys>`: Selecting Only What You Need

`Pick` creates a new type by selecting a **subset of properties** from an existing type. Think of it as "I only want these specific keys."

**Syntax:**
```typescript
Pick<OriginalType, "key1" | "key2" | "key3">
```

**Practical Example Registration Form:**

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "editor" | "viewer";
  createdAt: Date;
  updatedAt: Date;
}

// Derive a focused type for the registration form
type UserRegistrationInput = Pick<User, "name" | "email" | "passwordHash">;

// Equivalent to writing this manually (but now stays in sync automatically):
// type UserRegistrationInput = {
//   name: string;
//   email: string;
//   passwordHash: string;
// }

function registerUser(input: UserRegistrationInput): Promise<User> {
  // TypeScript enforces that only name, email, and passwordHash are passed
  return createUserInDB(input);
}
```

If you later add `phoneNumber` to `User`, your `registerUser` function is not affected unless you deliberately add it to the `Pick`. The relationship is explicit and intentional.

---

## `Omit<Type, Keys>`: Excluding What You Don't Need

`Omit` is the complement of `Pick`. Instead of listing what you *want*, you list what you *don't want*. It creates a new type with the specified keys **removed**.

**Syntax:**
```typescript
Omit<OriginalType, "key1" | "key2">
```

**Practical Example Public API Response:**

```typescript
// Never expose sensitive or internal fields in a public response
type PublicUserProfile = Omit<User, "passwordHash" | "createdAt" | "updatedAt">;

// Equivalent to:
// type PublicUserProfile = {
//   id: number;
//   name: string;
//   email: string;
//   role: "admin" | "editor" | "viewer";
// }

function getUserProfile(userId: number): Promise<PublicUserProfile> {
  // TypeScript guarantees passwordHash can never slip through
  return fetchAndStripSensitiveFields(userId);
}
```

`Omit` is especially powerful when your master interface is large and you only need to exclude a small number of fields. Instead of listing 15 properties you want to keep, you simply list the 2 you want to remove.

---

## Combining `Pick` and `Omit` for Complex Scenarios

These utility types compose cleanly with each other and with other TypeScript features.

**Example Admin Update Form (using Pick):**

```typescript
type AdminUserUpdate = Pick<User, "name" | "email" | "role">;

function updateUserAsAdmin(userId: number, updates: AdminUserUpdate): Promise<User> {
  // id, passwordHash, createdAt, updatedAt cannot be passed by design
  return patchUserInDB(userId, updates);
}
```

**Example Making Fields Optional for Partial Updates:**

Combine `Pick` with `Partial` to allow partial updates on a subset of fields:

```typescript
type UserPatchInput = Partial<Pick<User, "name" | "email" | "role">>;

// Now all three fields are optional perfect for PATCH requests
const patch: UserPatchInput = { role: "admin" }; // ✅ Valid
```

**Example Extending a Derived Type:**

You can extend a `Pick`-derived type to add fields that don't exist on the original:

```typescript
type UserWithToken = Pick<User, "id" | "name" | "email" | "role"> & {
  accessToken: string;
  expiresAt: Date;
};
```

---

## Why This Keeps Your Code DRY

Consider what happens when your `User` interface evolves:

```typescript
// You rename a field in your master interface
interface User {
  id: number;
  fullName: string; // was "name"
  email: string;
  // ... rest unchanged
}
```

With manual duplication, you'd have to hunt down and update `UserRegistrationInput`, `PublicUserProfile`, `AdminUserUpdate`, `UserWithToken`, and every other hand-written interface. Miss one, and you have a silent type mismatch.

With `Pick` and `Omit`, the derived types automatically reflect the change. If `"name"` no longer exists in `User`, TypeScript will give you a **compile-time error** at the `Pick<User, "name" | ...>` call site pointing you exactly where to make the update. Your single source of truth (the master interface) propagates changes throughout the entire codebase instantly.

---

## When to Use `Pick` vs. `Omit`

| Use `Pick` when | Use `Omit` when |
|---|---|
| You need only a **small subset** of fields | You need **most** fields, with a few removed |
| The selected fields are **explicitly meaningful** together (e.g., a form) | You want to **exclude sensitive or internal** fields |
| You want to be **intentional** about what is exposed | The master interface is **large** and listing keeps is verbose |

A good rule of thumb: if you're selecting fewer than half the fields, use `Pick`. If you're removing fewer than half, use `Omit`.

---


## Conclusion

`Pick` and `Omit` are two of TypeScript's most practical utility types. They transform your master interface into a **single source of truth**, from which you derive all the specialized shapes your application needs registration inputs, API responses, form models, update payloads, and more.

By eliminating manual interface duplication, you make your codebase genuinely DRY: when the master interface changes, derived types either update automatically or produce targeted compile-time errors that guide you to every impacted location. The result is a codebase that is easier to refactor, impossible to partially update, and far less error-prone.

Next time you find yourself copy-pasting an interface to tweak it, reach for `Pick` or `Omit` instead. Your future self and your teammates will thank you.
