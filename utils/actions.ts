import { categories } from "./mockData";

export const shouldForwardProp = <CustomProps extends Record<string, any>>(
  props: Array<keyof CustomProps>,
  prop: PropertyKey
): boolean => !props.includes(prop as string);

export const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: "smooth" });
};

export const isValidateEmail = (input: string) => {
  let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (pattern.test(input)) {
    return true;
  }
  return "Please enter a valid email address";
};
export const findCategory = (catName: string,categories:any[]) => {
  const findCategorieId = categories?.find(
    (category) => category.title === catName
  );
  return findCategorieId ? findCategorieId?._id : null;
};
