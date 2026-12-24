import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center py-20">
      <h1 className="text-3xl font-bold text-[#356A5A] mb-4">Thank you!</h1>
      <p className="text-gray-600 mb-8 max-w-md">
        We have received your message and will get back to you shortly.
      </p>
      <Link
        href="/beauty-pod"
        className="rounded-md bg-[#356A5A] px-6 py-3 text-white hover:bg-[#2b5648]"
      >
        Back to Beauty POD
      </Link>
    </main>
  );
}
