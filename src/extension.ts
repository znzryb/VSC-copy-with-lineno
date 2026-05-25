import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
  const disposable = vscode.commands.registerCommand('copyWithLineno.copy', async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      return;
    }
    const selection = editor.selection;
    if (selection.isEmpty) {
      return;
    }

    const filePath = editor.document.uri.fsPath;
    const startLine = selection.start.line + 1;
    let endLine = selection.end.line + 1;
    // 选区 end 落在下一行行首（character == 0）时实际不包含该行，回退一行
    if (selection.end.character === 0 && endLine > startLine) {
      endLine -= 1;
    }

    const lineRef = startLine === endLine ? `L${startLine}` : `L${startLine}-${endLine}`;
    const payload = `@${filePath}#${lineRef}`;

    await vscode.env.clipboard.writeText(payload);
  });

  context.subscriptions.push(disposable);
}

export function deactivate(): void {}
