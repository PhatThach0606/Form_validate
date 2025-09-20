import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addStudent } from "../store/student";
export default function FormValidation() {
  const listStudent = useSelector((state) => state.studentSlice.listStudent);
  const distpatch = useDispatch();
  const [state, setState] = useState({
    values: {
      MaSV: "",
      HoTen: "",
      SDT: "",
      Email: "",
    },
    errors: {
      MaSV: "",
      HoTen: "",
      SDT: "",
      Email: "",
    },
  });
  const [keyword, setKeyword] = useState("");
  const handleOnchange = (event) => {
    const { name, value } = event.target;
    //  update value
    setState({
      ...state,
      values: {
        ...state.values,
        [name]: value,
      },
    });
  };
  const handleError = (event) => {
    const { name, value } = event.target;
    let message = value === "" ? `Vui lòng nhập ${name}` : "";
    switch (name) {
      case "MaSV":
        if (value && !value.match(/^[0-9]+$/)) {
          message = "Vui lòng nhập số nguyên";
        } else {
          message = "";
        }
        break;
      case "HoTen":
        break;
      case "SDT":
        if (value && value.match(/^(0[3|5|7|8|9])[0-9]{8}$/)) {
          message = "";
        } else if (value !== "" && !value.match(/^(0[3|5|7|8|9])[0-9]{8}$/)) {
          message = `Vui lòng nhập SDT đúng định dạng 
           \n1. SDT phải đủ 10 số 
           \n2. Bắt đầu từ số 0 
           \n3. Đúng với số của nhà mạng `;
        }
        break;
      case "Email":
        if (
          value &&
          value.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)
        ) {
          message = "";
        } else {
          message = "Vui lòng nhập Email đúng định dạng";
        }
        break;
      default:
        break;
    }

    setState({
      ...state,
      errors: {
        ...state.errors,
        [name]: message,
      },
    });
  };
  const addSinhVien = (event) => {
    event.preventDefault();
    distpatch(addStudent(state.values));
    setState({
      values: {
        MaSV: "",
        HoTen: "",
        SDT: "",
        Email: "",
      },
      errors: {
        MaSV: "",
        HoTen: "",
        SDT: "",
        Email: "",
      },
    });
  };

  const renderSinhVien = () => {
    const listfilter = listStudent.filter((sv) => {
      return sv.HoTen.toLowerCase().includes(keyword.toLowerCase());
    });
    return listfilter.map((student) => (
      <tr
        key={student.MaSV}
        className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200"
      >
        <th
          scope="row"
          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
        >
          {student.MaSV}
        </th>
        <td className="px-6 py-4">{student.HoTen}</td>
        <td className="px-6 py-4">{student.SDT}</td>
        <td className="px-6 py-4">{student.Email}</td>
      </tr>
    ));
  };

  return (
    <div className="">
      <div className="bg-blue-950 py-5">
        <h1 className="text-center font-bold text-4xl text-white ">
          Thông tin Sinh Viên
        </h1>
      </div>
      <div className="container mx-auto mt-10 px-4 md:px-0">
        <form>
          <div className="grid gap-6 mb-6 md:grid-cols-2">
            <div>
              <label
                htmlFor="maSV"
                className="mb-2 text-sm  text-black font-semibold"
              >
                Mã số Sinh Viên
              </label>
              <input
                onChange={handleOnchange}
                onBlur={handleError}
                value={state.values.MaSV}
                name="MaSV"
                type="number"
                id="maSV"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Enter MSSV"
                required
              />
              {/* alert  */}
              {state.errors.MaSV && (
                <div
                  className="flex items-center p-4 mb-4 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 dark:border-red-800"
                  role="alert"
                >
                  <span className="sr-only">Info</span>
                  <div>
                    <span className="font-medium">{state.errors.MaSV}</span>
                  </div>
                </div>
              )}
            </div>
            <div>
              <label
                htmlFor="hoTen"
                className="mb-2 text-sm  text-black font-semibold"
              >
                Họ tên
              </label>
              <input
                onChange={handleOnchange}
                onBlur={handleError}
                value={state.values.HoTen}
                name="HoTen"
                type="text"
                id="hoTen"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Enter Ho Ten"
                required
              />
              {/* alert  */}
              {state.errors.HoTen && (
                <div
                  className="flex items-center p-4 mb-4 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 dark:border-red-800"
                  role="alert"
                >
                  <span className="sr-only">Info</span>
                  <div>
                    <span className="font-medium">{state.errors.HoTen}</span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="sdt"
                className="mb-2 text-sm  text-black font-semibold"
              >
                Số điện thoại
              </label>
              <input
                onChange={handleOnchange}
                onBlur={handleError}
                value={state.values.SDT}
                name="SDT"
                type="number"
                id="sdt"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Enter sdt"
                required
              />
              {state.errors.SDT && (
                <div
                  className="flex items-center p-4 mb-4 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 dark:border-red-800"
                  role="alert"
                >
                  <span className="sr-only">Info</span>
                  <div>
                    <span className="font-medium">{state.errors.SDT}</span>
                  </div>
                </div>
              )}
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 text-sm  text-black font-semibold"
              >
                Email
              </label>
              <input
                onChange={handleOnchange}
                onBlur={handleError}
                value={state.values.Email}
                name="Email"
                type="email"
                id="email"
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Enter email"
                required
              />
              {state.errors.Email && (
                <div
                  className="flex items-center p-4 mb-4 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 dark:border-red-800"
                  role="alert"
                >
                  <span className="sr-only">Info</span>
                  <div>
                    <span className="font-medium">{state.errors.Email}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={addSinhVien}
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Thêm Sinh viên
          </button>
        </form>

        <div className=" mt-10">
          {/* Search  */}
          <div className="grid grid-cols-3  text-sm  text-black font-semibold mb-10">
            <div className="">
              <label htmlFor="traCuu">Tra cứu Sinh Viên</label>
              <input
                name="Search"
                onChange={(event) => setKeyword(event.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                id="traCuu"
                type="text"
                placeholder="Enter name"
              />
            </div>
          </div>
          {/* Table  */}
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
              <thead className=" uppercase bg-gray-700  text-white">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Mã Sinh Viên
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Họ Tên
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Số Điện Thoại
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Email
                  </th>
                </tr>
              </thead>
              <tbody className="text-white">{renderSinhVien()}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
