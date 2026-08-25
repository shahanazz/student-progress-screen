import { studentData } from "@/lib/data";

export const WelcomeSection = () => {
  const { student } = studentData;

  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-emerald-600">Welcome back</p>

        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
          Good morning, {student.name}
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
          Keep building your Biology knowledge. A little practice today can make
          a big difference before your exam.
        </p>
      </div>
    </section>
  );
};
