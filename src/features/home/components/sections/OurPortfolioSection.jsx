import PropertyCard from "@/shared/components/cards/PropertyCard";
import InputQuery from "@/shared/components/query/InputQuery";
import SelectQuery from "@/shared/components/query/SelectQuery";

export default function OurPortfolioSection() {
  return (
    <section
      id="ourPortfolio"
      className="py-20 px-6 text-center mx-auto max-w-7xl"
    >
      <p className="text-primary font  text-lg tracking-wide  font-medium">
        OUR PORTFOLIO
      </p>
      <h2 className="font-semibold text-xl my-4">Available Projects</h2>
      <div className="w-24 border-b-4 border-primary mx-auto mt-6"></div>

      {/* -------------  Available -------------- */}
      <div className="flex items-center gap-6 bg-white shadow-2xl p-6 rounded-2xl mt-12">
        <div className="flex-2">
          <InputQuery className="bg-gray-100 " />
        </div>
        <div className="flex-1">
          <SelectQuery
            className="bg-gray-100  w-full"
            queryKey="bedrooms"
            placeholder="select bedrooms"
            options={[
              { label: "ALL Bedrooms", value: "ALL" },
              { label: "1 Bedroom", value: "1" },
              { label: "2 Bedroom", value: "2" },
            ]}
          />
        </div>
        <div className="flex-1">
          <SelectQuery
            className="bg-gray-100 w-full"
            queryKey="status"
            placeholder="select status"
            options={[
              { label: "All Status", value: "ALL" },
              { label: "Available", value: "available" },
              { label: "Pending", value: "pending" },
              { label: "Sold", value: "sold" },
            ]}
          />
        </div>
      </div>

      {/* ---------------- card ---------------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
      </div>
    </section>
  );
}
