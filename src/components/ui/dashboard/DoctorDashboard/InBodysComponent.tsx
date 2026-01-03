type InbodysComponentProps = {
  backgroundImage?: string;
  title?: string;
  subtitle?: string;
  linkHref?: string;
  linkLabel?: string;
  onClick?: () => void;
};

export default function InBodysComponent({
  backgroundImage = "",
  title = "",
  subtitle = "",
  linkHref = "/dashboard/Inbody",
  linkLabel = "Ajouter",
  onClick,
}: InbodysComponentProps) {
  return (
    <div
      className="bg-[#68071A] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#7F1225] transition-colors cursor-pointer text-center"
      onClick={onClick}
    >
      {linkLabel}
    </div>
  );
}