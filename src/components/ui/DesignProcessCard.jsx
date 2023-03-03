const DesignProcessCard = ({ step, designDescription }) => {
  return (
    <div class="relative rounded-[16px] bg-neutral-50 p-[32px] gap-[8px]">
      <div className="text-brand-main heading-three">{step}</div>
      {designDescription}
    </div>
  );
};

export default DesignProcessCard;
