import { Component, OnInit } from '@angular/core';

import { ConnectionsContent } from './connections-overview.content';

@Component({
  selector: 'connections-overview',
  templateUrl: './connections-overview.component.html',
  styleUrls: ['./connections-overview.component.scss']
})
export class ConnectionsOverview implements OnInit {
  content = ConnectionsContent;

  constructor() { }

  ngOnInit(): void {
  }

}
