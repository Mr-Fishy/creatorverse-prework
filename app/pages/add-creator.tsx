import { useState } from "react";
import { useNavigate, type MetaArgs } from "react-router";
import { FormButton, FormInput, FormTextArea } from "~/components/form";
import supabase from "~/libs/supabase";

export function meta({ }: MetaArgs) {
  return [
    { title: "Creatoverse" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function ViewCreator() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    description: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData(
      (prev) => ({ ...prev, [name]: value })
    );
  }

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("creators").insert([formData]);

    if (error)
      console.error(error);
    else
      navigate("/");
  };

  return (
    <div>
      <h2>Add a New Creator</h2>

      <form onSubmit={handleSubmit}>
        <FormInput
          label="Creator Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="e.g. Markiplier"
        />

        <FormInput
          label="Channel URL"
          name="url"
          type="url"
          value={formData.url}
          onChange={handleChange}
          required
          placeholder="https://youtube.come/..."
        />

        <FormTextArea
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          placeholder="Describe them!"
        />

        <FormButton type="submit" variant="primary">
          Save
        </FormButton>
      </form>
    </div>
  );
}
