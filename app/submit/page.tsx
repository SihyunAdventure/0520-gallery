"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createSubmission, type SubmitState } from "@/app/actions";

const initialState: SubmitState = {};

export default function SubmitPage() {
  const [state, formAction, pending] = useActionState(
    createSubmission,
    initialState,
  );

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">작품 등록</h1>
        <p className="text-neutral-500 mt-2 text-sm">
          이름과 작품 URL 만 있으면 됩니다. 강의 시간 안에 자유롭게 올려 주세요.
        </p>
      </div>

      <form action={formAction} className="space-y-6">
        <Field
          name="name"
          label="이름 / 닉네임"
          placeholder="홍길동"
          required
          maxLength={30}
          defaultValue={state.values?.name}
        />
        <Field
          name="title"
          label="작품 제목"
          placeholder="나의 첫 웹사이트"
          required
          maxLength={60}
          defaultValue={state.values?.title}
        />
        <Field
          name="url"
          label="작품 URL"
          placeholder="https://example.com"
          type="url"
          required
          defaultValue={state.values?.url}
        />
        <Field
          name="description"
          label="한 줄 소개 (선택)"
          placeholder="어떤 작품인지 짧게 알려 주세요"
          maxLength={140}
          defaultValue={state.values?.description}
        />

        {state.error ? (
          <div className="text-sm text-red-600">{state.error}</div>
        ) : null}

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="text-sm rounded-full bg-neutral-900 text-white px-5 py-2 hover:bg-neutral-700 transition disabled:opacity-50"
          >
            {pending ? "등록 중..." : "등록하기"}
          </button>
          <Link
            href="/"
            className="text-sm text-neutral-500 hover:text-neutral-900"
          >
            취소
          </Link>
        </div>
      </form>
    </div>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required,
  maxLength,
  defaultValue,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs text-neutral-500 mb-1">
        {label}
        {required ? " *" : ""}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        defaultValue={defaultValue}
        className="w-full border-b border-neutral-300 focus:border-neutral-900 outline-none py-2 text-base placeholder:text-neutral-400 bg-transparent"
      />
    </label>
  );
}
