import { Component, OnInit ,HostListener} from '@angular/core';
import { MatDialog } from '@angular/material';
import { MessageComponent } from '../../components/message/message.component';
import { AddProvider } from '../../../../src/app/services/add';
import * as AOS from 'aos';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  panelOpenState = false;
  panelOpenState1 = false;
  showScroll: boolean;
  showScrollHeight = 300;
  hideScrollHeight = 10;
  viewType = 0;
  leftCurly = '{';
  rightCurly = '}';
  constructor(public addProvider :AddProvider,public dialog: MatDialog) { }


  ngOnInit() {
    AOS.init({
      offset:100,
    });
    // Instant scroll to top on page load
    window.scrollTo(0, 0);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() 
  {
    if (( window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop) > this.showScrollHeight) 
    {
        this.showScroll = true;
    } 
    else if ( this.showScroll && (window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop) < this.hideScrollHeight) 
    { 
      this.showScroll = false; 
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
 

  changeView(i) {
    this.viewType = i;
  }

}
