import { Button } from "@/components/Button";
import { PageIntro } from "@/components/PageIntro";

export default function NotFound() {
  return (
    <PageIntro
      title="We could not find that page"
      lead="It may have moved. The product ranges are a good place to start again."
      action={<Button href="/products">Browse products</Button>}
    />
  );
}
