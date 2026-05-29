import { useState } from "react";
import { useNavigate, type MetaArgs } from "react-router";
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

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const { error } = await supabase.from("creators").insert([formData]);

    if (error)
      console.error(error);
    else
      navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      

      <button type="submit">Add Creator</button>
    </form>
  );
}