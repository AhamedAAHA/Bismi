"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { BadgeCheck, CalendarCheck2, ReceiptText } from "lucide-react";
import Logo from "@/components/Logo";
import { CampusCore } from "./CampusCore";

const SceneCanvas = dynamic(
  () => import("@/components/3d/SceneCanvas").then((module) => module.default),
  { ssr: false }
);

function CampusLights() {
  const { scene } = useThree();

  useEffect(() => {
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    const pointA = new THREE.PointLight(0x2dd4bf, 3);
    pointA.position.set(3, 4, 4);
    const pointB = new THREE.PointLight(0xd9a441, 1.2);
    pointB.position.set(-4, -2, 3);
    scene.add(ambient, pointA, pointB);

    return () => {
      scene.remove(ambient, pointA, pointB);
    };
  }, [scene]);

  return null;
}

export function CampusVisual() {
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setWebgl(Boolean(gl));
    } catch {
      setWebgl(false);
    }
  }, []);

  return (
    <div className="relative h-[430px] w-full overflow-visible sm:h-[520px] lg:h-[620px]">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative h-[300px] w-[300px] sm:h-[370px] sm:w-[370px]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(217,164,65,0.18),rgba(45,212,191,0.08)_36%,transparent_68%)] blur-2xl" />

          <div
            className="absolute inset-[-2%] rounded-full border border-[#2DD4BF]/[0.18]"
            style={{ transform: "rotate(-14deg) scaleY(0.34)" }}
          >
            <div className="campus-ring absolute inset-0 rounded-full border border-dashed border-[#2DD4BF]/[0.26]" />
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2DD4BF] shadow-[0_0_16px_rgba(45,212,191,0.9)]" />
          </div>

          <div
            className="absolute inset-[8%] rounded-full border border-[#D9A441]/[0.16]"
            style={{ transform: "rotate(24deg) scaleY(0.42)" }}
          >
            <div className="campus-ring campus-ring-reverse absolute inset-0 rounded-full border border-[#D9A441]/[0.26]" />
            <span className="absolute right-0 top-1/2 h-1.5 w-1.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-gold)] shadow-[0_0_14px_rgba(217,164,65,0.9)]" />
          </div>

          <div
            className="absolute inset-[20%] rounded-full border border-[#4F46E5]/[0.14]"
            style={{ transform: "rotate(-38deg) scaleY(0.5)" }}
          >
            <div className="campus-ring absolute inset-0 rounded-full border border-[#4F46E5]/[0.26]" />
          </div>

          {!webgl && (
            <div className="absolute inset-[26%] grid place-items-center">
              <div className="grid h-full w-full place-items-center rounded-full border border-[#D9A441]/[0.22] bg-[var(--surface-3)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_80px_rgba(217,164,65,0.16),0_0_40px_rgba(15,23,42,0.06)] backdrop-blur-xl">
                <div className="translate-y-1 text-center">
                  <Logo size="lg" showText={false} className="scale-150" />
                  <p className="mt-4 text-[7px] font-bold uppercase tracking-[0.28em] text-[var(--gold-ink)]">
                    Campus core
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <SceneCanvas
        className="absolute inset-0"
        camera={{ position: [0, 0.1, 6.4], fov: 34 }}
        opaque={false}
        interactive={false}
      >
        <CampusLights />
        <CampusCore />
      </SceneCanvas>

      <div className="campus-float absolute left-0 top-[18%] hidden max-w-[190px] items-center gap-3 rounded-2xl border-[var(--border)] bg-[var(--chip-bg)] p-3 shadow-[0_0_40px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:flex">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-teal)]/[0.12] text-[var(--accent-teal)]">
          <BadgeCheck className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[11px] font-semibold text-[var(--heading)]">Attendance synced</span>
          <span className="block text-[10px] text-[var(--muted)]">Grade 10 · Today</span>
        </span>
      </div>

      <div className="campus-float-delayed absolute bottom-[20%] right-0 hidden max-w-[200px] items-center gap-3 rounded-2xl border-[var(--border)] bg-[var(--chip-bg)] p-3 shadow-[0_0_40px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:flex">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--accent-gold)]/[0.12] text-[var(--accent-gold)]">
          <ReceiptText className="h-4 w-4" />
        </span>
        <span>
          <span className="block text-[11px] font-semibold text-[var(--heading)]">Receipt generated</span>
          <span className="block text-[10px] text-[var(--muted)]">Fees · Term 2</span>
        </span>
      </div>

      <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border-[var(--border)] bg-[var(--chip-bg)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] backdrop-blur-md">
        <CalendarCheck2 className="h-3 w-3 text-[#2DD4BF]" />
        Live campus core
      </div>
    </div>
  );
}
