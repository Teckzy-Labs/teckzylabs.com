import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="section">
      <div class="container">
        <h1 class="display-4 mb-50 text-center">Blog & Insights</h1>
        
        <div class="row">
          <div class="col-lg-6 col-md-12 mb-40" *ngFor="let article of articles">
            <div class="blog-card">
              <img src="assets/imgs/page/homepage1/service1.png" alt="{{ article.title }}" class="img-fluid mb-20">
              <div class="blog-content">
                <small class="text-muted">{{ article.date }} | {{ article.author }}</small>
                <h3 class="mt-10 mb-15">{{ article.title }}</h3>
                <p>{{ article.excerpt }}</p>
                <a href="#" class="link-effect">Read More →</a>
              </div>
            </div>
          </div>
        </div>
        
        <div class="row mt-50">
          <div class="col-12 text-center">
            <button class="btn-primary">Load More Articles</button>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './blog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogComponent {
  articles = [
    {
      title: 'The Future of Web Development in 2024',
      excerpt: 'Explore the latest trends in web development, from AI integration to performance optimization.',
      author: 'TeckzyLabs',
      date: 'Dec 15, 2024'
    },
    {
      title: 'Cloud Migration Best Practices',
      excerpt: 'Learn how to successfully migrate your applications to the cloud with minimal disruption.',
      author: 'TeckzyLabs',
      date: 'Dec 10, 2024'
    },
    {
      title: 'Why UI/UX Design Matters',
      excerpt: 'Understanding how great design can improve user engagement and business metrics.',
      author: 'TeckzyLabs',
      date: 'Dec 5, 2024'
    },
    {
      title: 'Mobile App Development Tips',
      excerpt: 'Essential tips for developing successful mobile applications that users love.',
      author: 'TeckzyLabs',
      date: 'Nov 28, 2024'
    }
  ];
}
