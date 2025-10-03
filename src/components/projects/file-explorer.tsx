'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CodeViewer } from '@/components/projects/code-viewer';
import {
  Directory,
  File,
  FileSystemNode,
} from '@/lib/definitions';
import { ChevronRight, File as FileIcon, Folder } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../ui/collapsible';

function findFirstFile(nodes: FileSystemNode[]): File | null {
  for (const node of nodes) {
    if (node.type === 'file') {
      return node;
    }
    if (node.type === 'directory') {
      const file = findFirstFile(node.children);
      if (file) return file;
    }
  }
  return null;
}

export function FileExplorer({ files }: { files: FileSystemNode[] }) {
  const firstFile = findFirstFile(files);
  const [selectedFile, setSelectedFile] = useState<File | null>(firstFile);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg">File Explorer</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <div className="max-h-60 overflow-y-auto p-2">
            {files.map((node) => (
              <FileTreeNode
                key={node.name}
                node={node}
                onFileSelect={setSelectedFile}
                selectedFile={selectedFile}
                level={0}
              />
            ))}
          </div>
          {selectedFile && (
            <div className="border-t">
               <div className="p-2 text-sm font-medium text-muted-foreground border-b">{selectedFile.name}</div>
              <CodeViewer
                code={selectedFile.content}
                className="max-h-[400px] overflow-auto rounded-t-none"
              />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function FileTreeNode({
  node,
  onFileSelect,
  selectedFile,
  level = 0,
}: {
  node: FileSystemNode;
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  level: number;
}) {
  const [isOpen, setIsOpen] = useState(true);

  if (node.type === 'directory') {
    return (
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <button
            className="flex w-full items-center gap-2 rounded-md p-1.5 text-left text-sm hover:bg-muted"
            style={{ paddingLeft: `${level * 1.5 + 0.375}rem` }}
          >
            <ChevronRight
              className={cn(
                'h-4 w-4 shrink-0 transition-transform',
                isOpen && 'rotate-90'
              )}
            />
            <Folder className="h-4 w-4 text-blue-500" />
            <span className="font-medium">{node.name}</span>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="py-1">
            {node.children.map((child) => (
              <FileTreeNode
                key={child.name}
                node={child}
                onFileSelect={onFileSelect}
                selectedFile={selectedFile}
                level={level + 1}
              />
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    );
  }

  // It's a file
  return (
    <button
      className={cn(
        'flex w-full items-center gap-2 rounded-md p-1.5 text-left text-sm hover:bg-muted',
        selectedFile?.name === node.name && 'bg-muted'
      )}
      style={{ paddingLeft: `${level * 1.5 + 0.375}rem` }}
      onClick={() => onFileSelect(node)}
    >
      <FileIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
      <span>{node.name}</span>
    </button>
  );
}
