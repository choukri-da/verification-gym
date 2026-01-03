export default function ThankYouPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-6">
      <h1 className="text-3xl font-bold text-yellow-400 mb-4">
        Thank you for your registration!
      </h1>
      <p className="text-lg text-white">
        Your registration is pending confirmation.
      </p>
    </div>
  );
}