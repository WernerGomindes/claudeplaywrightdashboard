import { Component, signal, HostListener, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavItem {
  icon: string;
  label: string;
  active?: boolean;
  badge?: number;
}

interface Order {
  avatar: string;
  name: string;
  amount: string;
  status: 'Completed' | 'Chargeback' | 'Pending';
  date: string;
}

interface Sale {
  avatar: string;
  name: string;
  time: string;
  amount: string;
}

interface ChartBar {
  day: string;
  value: number;
  height: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit {
  @ViewChild('mainContent') mainContent!: ElementRef;

  scrollY = signal(0);
  activeNav = signal('Dashboard');
  hoveredBar = signal<number | null>(null);
  tooltipPosition = signal({ x: 0, y: 0 });
  hoveredNavItem: string | null = null;

  navItems: NavItem[] = [
    { icon: 'dashboard', label: 'Dashboard', active: true },
    { icon: 'statistics', label: 'Statistics' },
    { icon: 'payment', label: 'Payment' },
    { icon: 'transactions', label: 'Transactions' },
    { icon: 'products', label: 'Products' },
    { icon: 'customer', label: 'Customer' },
    { icon: 'messages', label: 'Messages', badge: 5 },
    { icon: 'settings', label: 'Settings' },
  ];

  chartData: ChartBar[] = [
    { day: 'Mon', value: 18000, height: 45 },
    { day: 'Tue', value: 28000, height: 70 },
    { day: 'Wed', value: 33567, height: 84 },
    { day: 'Thu', value: 22000, height: 55 },
    { day: 'Fri', value: 15000, height: 38 },
    { day: 'Sat', value: 12000, height: 30 },
    { day: 'Sun', value: 8000, height: 20 },
  ];

  orders: Order[] = [
    { avatar: 'DA', name: 'David Astee', amount: '$1,456', status: 'Chargeback', date: '11 Sep 2022' },
    { avatar: 'MH', name: 'Maria Hulama', amount: '$42,4378', status: 'Completed', date: '11 Sep 2022' },
    { avatar: 'AS', name: 'Arnold Swarz', amount: '$3,412', status: 'Completed', date: '11 Sep 2022' },
  ];

  recentSales: Sale[] = [
    { avatar: 'SS', name: 'Steven Summer', time: '02 Minutes Ago', amount: '+ $52.00' },
    { avatar: 'JM', name: 'Jordan Maizee', time: '02 Minutes Ago', amount: '+ $83.00' },
    { avatar: 'JA', name: 'Jessica Alba', time: '05 Minutes Ago', amount: '+ $61.60' },
    { avatar: 'AA', name: 'Anna Armas', time: '05 Minutes Ago', amount: '+ $2351.00' },
    { avatar: 'AB', name: 'Angelina Boo', time: '10 Minutes Ago', amount: '+ $152.00' },
    { avatar: 'AK', name: 'Anastasia Koss', time: '12 Minutes Ago', amount: '+ $542.00' },
  ];

  ngAfterViewInit() {
    // Initialize animations
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrollY.set(window.scrollY);
  }

  onMainScroll(event: Event) {
    const target = event.target as HTMLElement;
    this.scrollY.set(target.scrollTop);
  }

  setActiveNav(label: string) {
    this.activeNav.set(label);
    this.navItems = this.navItems.map(item => ({
      ...item,
      active: item.label === label
    }));
  }

  onBarHover(index: number | null, event?: MouseEvent) {
    this.hoveredBar.set(index);
    if (event && index !== null) {
      const rect = (event.target as HTMLElement).getBoundingClientRect();
      this.tooltipPosition.set({
        x: rect.left + rect.width / 2,
        y: rect.top - 10
      });
    }
  }

  getParallaxTransform(factor: number): string {
    return `translateY(${this.scrollY() * factor}px)`;
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  getAvatarColor(initials: string): string {
    const colors = ['#e8e4d9', '#d4e8d4', '#e8d4d4', '#d4d4e8', '#e8e4d4'];
    const index = initials.charCodeAt(0) % colors.length;
    return colors[index];
  }
}
