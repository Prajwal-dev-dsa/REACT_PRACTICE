import React from "react";
import { useForm } from "react-hook-form";

function Form({ handleFormSubmitData }) {
  const { register, handleSubmit, reset } = useForm();

  const handleFormSubmit = handleSubmit((data) => {
    handleFormSubmitData(data);
    reset();
  });

  return (
    <div className="mt-10 gap-10 flex justify-center">
      <form className="flex gap-10" action="" onSubmit={handleFormSubmit}>
        <input
          {...register("name")}
          className="rounded-md px-2 py-1 text-base font-semibold outline-none"
          type="text"
          placeholder="Name"
        />
        <input
          {...register("email")}
          className="rounded-md px-2 py-1 text-base font-semibold outline-none"
          type="email"
          placeholder="Email"
        />
        <input
          {...register("image")}
          className="rounded-md px-2 py-1 text-base font-semibold outline-none"
          type="text"
          placeholder="Image Url"
        />
        <input
          className="rounded-md px-5 py-1 cursor-pointer bg-blue-500 text-white font-semibold"
          type="submit"
        />
      </form>
    </div>
  );
}

export default Form;
