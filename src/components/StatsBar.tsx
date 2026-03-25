import { useTranslation } from "react-i18next";

const StatsBar = () => {
  const { t } = useTranslation();

  const stats = [
    { value: "8+", label: t("stats.years") },
    { value: "8500+", label: t("stats.guests") },
    { value: "95%", label: t("stats.rating") },
    { value: "61+", label: t("stats.nationalities") },
  ];

  return (
    <div className="bg-card py-8">
      <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((stat) => (
          <div key={stat.value}>
            <div className="stat-number">{stat.value}</div>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsBar;
