import React from 'react';
import Container from './Container';
import ServiceCard from './ServiceCard';
import { siteContent } from '../data/siteContent';

const ServicesSection = () => {
  return (
    <section className="py-10 md:py-16">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {siteContent.services.map((service, index) => (
            <ServiceCard 
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
              buttonText={service.buttonText}
              bgColor={service.bgColor}
              delay={index * 0.1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;
