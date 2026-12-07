"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
} from "lucide-react"
import { loginAction } from "@/app/actions/auth"
import { toast } from "sonner"

export default function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const shouldReduceMotion = useReducedMotion()

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true)
    const result = await loginAction(formData)

    if (result.success) {
      toast.success("Welcome back!")
      router.push("/admin")
    } else {
      toast.error(result.error)
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted/40 px-4 py-8 sm:px-6 lg:px-8">
      <motion.section
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.45,
          ease: "easeOut",
        }}
        aria-labelledby="login-title"
        className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-xl lg:grid-cols-2"
      >
        <div className="relative isolate flex min-h-60 flex-col justify-between overflow-hidden bg-primary p-7 text-white sm:min-h-72 sm:p-10 lg:min-h-[620px] lg:p-12">
          <Image
            src="/images/home/home-3.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="-z-20 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-br from-black/75 via-black/45 to-primary/65"
          />

          <div className="flex items-center gap-4">
            <div className="grid size-[72px] shrink-0 place-items-center rounded-full bg-white p-1.5 shadow-lg">
              <Image
                src="/logo.png"
                alt="Siloam Raniban Church logo"
                width={64}
                height={64}
                className="size-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-white/80">
                Siloam Raniban Church
              </p>
              <p className="mt-1 text-lg font-semibold">
                Church administration
              </p>
            </div>
          </div>

          <div className="mt-10 max-w-md">
            <p className="text-sm font-medium text-white/75">
              A place of grace, community, and hope
            </p>
            <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
              Serving our church family, together.
            </h2>
          </div>
        </div>

        <div className="flex items-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <p className="mb-3 text-sm font-semibold text-primary">
              Admin portal
            </p>
            <h1
              id="login-title"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Welcome back
            </h1>
            <p className="mt-3 text-base leading-6 text-muted-foreground">
              Sign in to manage church content and updates.
            </p>

            <form action={handleSubmit} className="mt-8 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-foreground"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    placeholder="you@example.com"
                    className="min-h-12 w-full rounded-xl border border-border bg-background pr-4 pl-11 text-base text-foreground transition-colors outline-none placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-foreground"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    placeholder="Enter your password"
                    className="min-h-12 w-full rounded-xl border border-border bg-background pr-12 pl-11 text-base text-foreground transition-colors outline-none placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      aria-hidden="true"
                      className="mr-2 size-5 animate-spin motion-reduce:animate-none"
                    />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in{" "}
                    <ArrowRight aria-hidden="true" className="ml-2 size-4" />
                  </>
                )}
              </button>
            </form>

            <Link
              href="/"
              className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to Siloam Raniban Church
            </Link>
          </div>
        </div>
      </motion.section>
    </main>
  )
}
