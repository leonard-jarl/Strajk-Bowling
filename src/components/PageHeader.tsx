import Logo from "./Logo";
import type { PageHeaderProps } from "../interfaces";

function PageHeader({ title }: PageHeaderProps) {
  return (
    <section className="flex flex-col w-full items-center justify-center">
      <Logo size="small" />
      <h1 className="text-[60px]">{title}</h1>
    </section>
  );
}

export default PageHeader;
