import { Button } from "./Button";

export function PricingCard({ tier, price, features, featured }: any) {
  return (
    <div className={`glass p-8 rounded-2xl shadow-xl transform transition ${featured ? 'scale-105' : ''}`}>
      <h3 className="text-2xl font-bold mb-4">{tier}</h3>
      <div className="text-4xl mb-6">{price}</div>
      <ul className="space-y-2 mb-6">{features.map((f:string,i:number)=><li key={i}>• {f}</li>)}</ul>
      <Button variant={featured?'primary':'secondary'}>Choose</Button>
    </div>
  );
}
