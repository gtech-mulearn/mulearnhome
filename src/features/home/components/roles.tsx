"use client";

import type { Variants } from "framer-motion";
import { useState } from "react";
import { MotionDiv, MuImage } from "@/components/layouts";
import { Section, SectionHeading } from "@/components/sections";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { rolesContent, rolesTitle } from "../data/home.data";
import type { Role, RoleItem } from "../types/home.types";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Roles() {
  const [activeRole, setActiveRole] = useState<string>("learner");

  return (
    <Section>
      <SectionHeading
        title={
          <>
            <span className="text-brand-blue">Roles</span> in μLearn Network
          </>
        }
        description="A brief overview of the diverse roles that power our network."
      />

      <Tabs value={activeRole} onValueChange={setActiveRole} className="mt-12 w-full">
        <div className="flex flex-col w-full mb-6 items-center justify-center sm:hidden">
          <Select value={activeRole} onValueChange={(v) => setActiveRole(v)}>
            <SelectTrigger
              className="w-[200px] border-brand-blue shadow-[0_4px_16px_rgba(60,130,246,0.18)] text-brand-blue"
              aria-label="Select a role"
            >
              <SelectValue placeholder="Select Role" />
            </SelectTrigger>
            <SelectContent>
              {rolesTitle.map((role: Role) => (
                <SelectItem key={role.id} value={role.id}>
                  {role.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <TabsList className="mx-auto mb-10 hidden sm:flex">
          {rolesTitle.map((role: Role) => (
            <TabsTrigger key={role.id} value={role.id}>
              {role.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {rolesTitle.map((role: Role) => (
          <TabsContent key={role.id} value={role.id} className="mt-0">
            <MotionDiv
              className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] sm:gap-5 sm:px-5"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
            >
              {rolesContent[role.id].map((item: RoleItem) => (
                <MotionDiv key={item.id} variants={fadeInUp}>
                  <Card variant="hoverable" className="h-full border-brand-blue/10">
                    <CardHeader className="p-0">
                      <MuImage
                        src={item.image}
                        alt={item.name}
                        width={300}
                        height={200}
                        className="w-full max-sm:aspect-6/5 sm:min-h-[220px] object-cover rounded-t-lg"
                        sizes="(min-width: 640px) 290px, 50vw"
                      />
                    </CardHeader>
                    <CardContent className="p-3 sm:p-5 text-center">
                      <CardTitle className="text-sm sm:text-[1.1rem] font-bold text-foreground mb-2">
                        {item.name}
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-[0.85rem] font-normal text-muted-foreground">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </MotionDiv>
              ))}
            </MotionDiv>
          </TabsContent>
        ))}
      </Tabs>
    </Section>
  );
}
