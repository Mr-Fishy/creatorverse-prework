import type { Route } from "./+types/add-creator";
import { useState } from "react";
import { useNavigate } from "react-router";

import supabase from "~/libs/supabase";
import { FormButton, FormInput, FormTextArea } from "~/components/form";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Creatorverse | New" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function ViewCreator() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    imageURL: "",
    description: ""
  });
  const [isDisabledSave, setIsDisabledSave] = useState<boolean>(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData(
      (prev) => ({ ...prev, [name]: value })
    );

    if (formData.name && formData.url && formData.description)
      setIsDisabledSave(false);
    else
      setIsDisabledSave(true);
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
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Add a New Creator to the List!</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
          placeholder="https://youtube.com/..."
        />

        <FormInput
          label="Creator Image URL"
          name="imageURL"
          type="imageURL"
          value={formData.imageURL}
          onChange={handleChange}
          placeholder="https://google.com/image/..."
        />

        <FormTextArea
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          placeholder="Describe them!"
        />

        <FormButton type="submit" variant="primary" className="w-fit" disabled={isDisabledSave}>
          Save
        </FormButton>
      </form>
    </div>
  );
}
