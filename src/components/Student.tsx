import { memo, lazy, useState } from 'react';
const StudentForm = lazy(() => import('./StudentForm'));
const StudentWrapper = lazy(() => import('./StudentWrapper'));

interface IStudent {
  id: number;
  full_name: string;
  age: number | "";
  address: string;
  group: string;
}

const Student = () => {
  const [data, setData] = useState<IStudent[]>([]);
  const [open, setOpen] = useState<boolean>(false);

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <div className="Student">
      <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-indigo-900 via-indigo-500 to-gray-200 shadow-lg">
        <h2 className="text-2xl font-extrabold text-white tracking-wide drop-shadow-lg">
          Students
        </h2>
        <button
          onClick={() => setOpen(true)}
          className="bg-white text-indigo-600 font-semibold px-5 py-2 rounded-xl shadow-md hover:shadow-xl hover:bg-indigo-50 transition-all duration-300 ease-out"
        >
          Add Student
        </button>
      </header>

      <StudentForm setData={setData} setOpen={setOpen} open={open} />

      <StudentWrapper data={data} Delete={handleDelete} />
    </div>
  );
};

export default memo(Student);
