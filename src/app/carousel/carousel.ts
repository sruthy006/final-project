import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../service';

@Component({
  selector: 'app-carousel',
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  products: any[] = [];

  constructor(private service: Service) { }

  ngOnInit() {
    // Custom banner images
    this.products = [
      {
        thumbnail: 'https://s2.glbimg.com/u5gkmKzdrLkzSrIaC3_TcSJOgr4=/smart/e.glbimg.com/og/ed/f/original/2022/06/07/gettyimages-1309118928.jpg',
        title: 'Discover Luxury Beauty',
        description: 'Explore our latest collection of premium fragrances and cosmetics.'
      },
      {
        thumbnail: 'https://png.pngtree.com/background/20230414/original/pngtree-makeup-skin-care-products-cosmetics-beauty-photography-advertising-background-picture-image_2424108.jpg',
        title: 'Revitalize Your Skin',
        description: 'Find the best skincare products for a glowing complexion.'
      },
      {
        thumbnail: 'https://techmerpm-devsite.azurewebsites.net/wp-content/uploads/2021/11/Consumer-Electronics-scaled.jpeg',
        title: 'Latest Electronics',
        description: 'Upgrade your tech with our wide range of consumer electronics.'
      }
    ];
  }
}
