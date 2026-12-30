import { MuImage } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselSlide } from "@/components/ui/carousel";
import { cdnUrl } from "@/shared/api/cdn";
import { SuccessStories } from "../../data/company.data";

export const Success = () => {
  const fallbackImage = cdnUrl("public/assets/team/default.webp");
  return (
    <Section>
      <SectionHeading
        title={
          <>
            What <span className="text-brand-blue">partners and supporters</span> say
          </>
        }
      />
      <Carousel
        options={{ loop: true, align: "start" }}
        autoplay={{ delay: 4000, pauseOnMouseEnter: true }}
        trackClassName="-ml-6"
        className="mt-12"
      >
        {SuccessStories.map((story) => (
          <CarouselSlide
            key={story.id}
            className="flex-[0_0_100%] pb-2 pl-6 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
          >
            <Card className="h-full border-brand-blue/10">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <MuImage
                  src={story.profileImage || fallbackImage}
                  alt=""
                  width={100}
                  height={100}
                  className="size-25 rounded-full object-cover"
                />
                <h3 className="mt-4 text-xl font-bold">{story.name}</h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {story.role}, {story.company}
                </p>
                <p className="mt-4 text-sm font-medium">{story.quote}</p>
              </CardContent>
            </Card>
          </CarouselSlide>
        ))}
      </Carousel>
    </Section>
  );
};
