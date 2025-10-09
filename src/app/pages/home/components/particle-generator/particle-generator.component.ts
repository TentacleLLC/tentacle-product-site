import { Component } from '@angular/core';

import { PlatformInspectorService } from 'src/app/services';

@Component({
  selector: 'particle-generator',
  templateUrl: './particle-generator.component.html',
  styleUrls: ['./particle-generator.component.scss'],
})
export class ParticleGenerator {
  isValidPlatform = false;
  particleConfig = {
    colors: ['#93ED88', '#9BE2FD', '#9BE2FD', '#6698c6', '#C2EAF9'],
    numParticles: 50,
    animationOptions: {
      duration: (Math.random() + 1) * 3000, // random duration
      direction: 'alternate',
      fill: 'both',
      iterations: Infinity,
      easing: 'ease-in-out',
    }
  };

  constructor(private platformInspector: PlatformInspectorService) {
    this.isValidPlatform = this.platformInspector.PlatformBrowser();

    if (this.isValidPlatform) this.generateParticles();
  }

  ngOnDestroy() {
    if (this.isValidPlatform) this.removeParticles();
  }

  generateParticles(): void {
    const colors = this.particleConfig.colors;
    const numberOfColors = this.particleConfig.colors.length;
    const particleContainer = [];

    for (let i = 0; i < this.particleConfig.numParticles; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.background = colors[Math.floor(Math.random() * numberOfColors)];
      particle.style.left = `${Math.floor(Math.random() * 100)}vw`;
      particle.style.top = `${Math.floor(Math.random() * 100)}vh`;
      particle.style.transform = `scale(${Math.random()})`;
      particle.style.width = `${Math.random()}em`;
      particle.style.height = particle.style.width;
      particleContainer.push(particle);
      document.body.append(particle);
    }

    // Keyframes
    particleContainer.forEach((particle, index) => {
      const to = {
        x: Math.random() * (index % 200 === 0 ? -11 : 11),
        y: Math.random() * 12,
      };

      particle.animate(
        [
          { transform: 'translate(0, 0)' },
          { transform: `translate(${to.x}rem, ${to.y}rem)` },
        ],
        this.particleConfig.animationOptions
      );
    });
  }

  removeParticles(): void {
    const elementArray = document.getElementsByClassName('particle');
    while (elementArray[0]) {
      elementArray[0].parentNode.removeChild(elementArray[0]);
    }
  }
}
