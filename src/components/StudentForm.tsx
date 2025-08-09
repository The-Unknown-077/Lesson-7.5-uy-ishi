import { memo, useState, type ChangeEvent, type FormEvent, type FC, type Dispatch, type SetStateAction } from "react";

interface Props {
  setData: Dispatch<SetStateAction<IStudent[]>>;
  setOpen: Dispatch<SetStateAction<boolean>>;
  open: boolean;
}
interface IStudent {
  id: number;
  full_name: string;
  age: number | "";
  address: string;
  group: string;
}

const initialState: IStudent = {
  id: Date.now(),
  full_name: "",
  age: "",
  address: "",
  group: "",
};

const StudentForm: FC<Props> = ({ setData, setOpen, open }) => {
  const [formData, setFormData] = useState<IStudent>(initialState);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) || "" : value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setData((prev) => [...prev, formData]);
    setFormData({ ...initialState, id: Date.now() });
    setOpen(false);
  };

  return (
    <div className={`w-[400px] absolute duration-300 top-[-50%] ${open ? "top-[50%]": ""} left-[50%] translate-x-[-50%] translate-y-[-50%] mx-auto mt-10 bg-white p-6 rounded-2xl shadow-2xl`}>
      <h2 className="text-2xl font-bold text-center mb-6 text-indigo-600">
        Student Form
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter full name"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter age"
            min={1}
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter address"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Group</label>
          <input
            type="text"
            name="group"
            value={formData.group}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Enter group"
            required
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg font-medium transition"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-black py-2 rounded-lg font-medium transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default memo(StudentForm);
