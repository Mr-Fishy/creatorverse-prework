import type { Route } from "./+types/edit-creator";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import supabase from "~/libs/supabase";
import { FormButton, FormInput, FormTextArea } from "~/components/form";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Creatoverse | Edit" },
    { name: "description", content: "A CodePath prework that lets you view, add, and delete creators from a database!" },
  ];
}

export default function EditCreator() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [creator, setCreator] = useState<any>({
    name: "",
    url: "",
    imageURL: "",
    description: ""
  });
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    imageURL: "",
    description: ""
  });

  const isDisabledSave = !formData.name || !formData.url || !formData.description;

  useEffect(() => {
    const fetchCreator = async () => {
      const { data, error } = await supabase.from("creators").select("*").eq("id", id).single();

      if (error) {
        console.error("Error fetching creators: ", error);
      } else if (data) {
        setCreator(data);

        setFormData({
          name: data.name || "",
          url: data.url || "",
          imageURL: data.imageURL || "",
          description: data.description || ""
        })
      }

      setIsLoading(false);
    }

    fetchCreator();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    setFormData(
      (prev) => ({ ...prev, [name]: value })
    );
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = await supabase.from("creators").update(formData).eq("id", id);

    if (error)
      console.error(error);
    else
      navigate("/");
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium">Editing {creator.name}</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormInput
          label="Creator Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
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
