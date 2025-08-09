import { memo, type FC } from 'react';

interface IStudent {
  id: number;
  full_name: string;
  age: number | "";
  address: string;
  group: string;
}
interface Props {
  data: IStudent[];
  Delete: (id: number) => void
}

const StudentWrapper: FC<Props> = ({ data, Delete }) => {
  return (
    <div className="grid grid-cols-4 gap-[20px]">
      {
        data.map((student) => (
          <div key={student.id} className="w-[300px] h-[360px] mx-auto mt-10 bg-white p-6 rounded-2xl shadow-2xl">
            <h2 className="text-2xl font-bold text-center mb-6 text-indigo-600">Student: <p className='text-gray-500'>{student.id}</p></h2>
            <div className="flex justify-start gap-[10px]">
              <p className='mb-[6px] font-semibold text-[18px]'>Full Name:</p>
              <p className='truncate text-[18px] fonst-medium text-indigo-600'>{student.full_name}</p>
            </div>
            <div className="flex justify-start gap-[10px]">
              <p className='mb-[6px] font-semibold text-[18px]'>Age:</p>
              <p className='truncate text-[18px] fonst-medium text-indigo-600'>{student.age}</p>
            </div>
            <div className="flex justify-start gap-[10px]">
              <p className='mb-[6px] font-semibold text-[18px]'>Address:</p>
              <p className='truncate text-[18px] fonst-medium text-indigo-600'>{student.address}</p>
            </div>
            <div className="flex justify-start gap-[10px] mb-[14px]">
              <p className='mb-[6px] font-semibold text-[18px]'>Group:</p>
              <p className='truncate text-[18px] fonst-medium text-indigo-600'>{student.group}</p>
            </div>
            <button onClick={() => Delete(student.id)} className='bg-red-600 mt-[40px] w-full text-white font-semibold px-5 py-2 rounded-[10px] shadow-md hover:shadow-xl hover:bg-red-500 duration-300'>Delete</button>
          </div>
        ))
      }
    </div>
  );
};

export default memo(StudentWrapper);