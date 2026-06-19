import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageTitleSync } from "@/components/page-title-sync";
import { VoiceBoard } from "@/components/voice-board";
import { characters, getCharacter } from "@/lib/button-data";
import { getText } from "@/lib/i18n";

export function generateStaticParams() {
  return characters.map((character) => ({ character: character.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ character: string }>;
}): Promise<Metadata> {
  const { character: slug } = await params;
  const character = getCharacter(slug);

  if (!character) {
    return {
      title: "没有找到这个按钮面板 - 猫猫冲按钮站",
    };
  }

  const title = `${getText(character.name, "zh-CN")} 按钮 - 猫猫冲按钮站`;
  const description = `${getText(character.name, "zh-CN")} 的声音按钮合集 - 猫猫冲按钮站`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ character: string }>;
}) {
  const { character: slug } = await params;
  const character = getCharacter(slug);

  if (!character) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="page-shell text-sm text-muted">正在加载按钮面板...</div>}>
      <PageTitleSync title={character.name} />
      <VoiceBoard character={character} />
    </Suspense>
  );
}