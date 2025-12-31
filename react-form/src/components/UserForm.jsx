import { useForm } from "react-hook-form";
import { useState } from "react";
import Modal from "./Modal";
import UserDetails from "./UserDetails";

function UserForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [modalOpen, setModalOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  const onSubmit = (data) => {
    setUserData(data);
    setModalOpen(true);
  };

  return (
    <div>
      <h2>User Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
            placeholder="Name"
            {...register("name", {
                required: "Name is required",
                pattern: {
                value: /^[A-Za-z\s]+$/,
                message: "Name should contain only alphabets"
                }
            })}
            />
            <p>{errors.name?.message}</p>

        </div>

        <div>
          <input
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email"
              }
            })}
          />
          <p>{errors.email?.message}</p>
        </div>

        <div>
          <input
            type="number"
            placeholder="Age"
            {...register("age", {
              required: "Age is required",
              min: { value: 18, message: "Must be 18+" }
            })}
          />
          <p>{errors.age?.message}</p>
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        {userData && <UserDetails data={userData} />}
      </Modal>
    </div>
  );
}

export default UserForm;
