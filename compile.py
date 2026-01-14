import os

def find_all_files(folder_path, extensions=(".js", ".css")):
    """Recursively find all files with the given extensions in the folder."""
    matched_files = []
    for root, dirs, files in os.walk(folder_path):
        for file in files:
            if file.endswith(extensions):
                full_path = os.path.join(root, file)
                matched_files.append(full_path)
    return matched_files


def merge_all_js_css_files(folder_path, output_file="compile.txt"):
    """
    Merges all .js and .css files (including subfolders) into one text file.
    Adds the file path as a title header before each file's content.
    """
    if not os.path.isdir(folder_path):
        print(f"❌ Error: '{folder_path}' is not a valid folder path.")
        return

    # Find all .js and .css files recursively
    all_files = find_all_files(folder_path, (".js", ".css"))
    if not all_files:
        print("⚠️ No .js or .css files found in this folder or its subfolders.")
        return

    # Sort alphabetically for consistency
    all_files.sort()

    with open(output_file, "w", encoding="utf-8") as outfile:
        for idx, file_path in enumerate(all_files, start=1):
            try:
                with open(file_path, "r", encoding="utf-8") as infile:
                    content = infile.read()

                rel_path = os.path.relpath(file_path, folder_path)

                outfile.write(f"\n{'=' * 100}\n")
                outfile.write(f"📄 File {idx}: {rel_path}\n")
                outfile.write(f"{'=' * 100}\n\n")
                outfile.write(content)
                outfile.write("\n\n")

            except Exception as e:
                print(f"❌ Error reading '{file_path}': {e}")

    print(f"\n✅ All .js and .css files merged into: {os.path.abspath(output_file)}")


# Example usage:
if __name__ == "__main__":
    folder_path = r"E:\my-temp-app\src"  # <-- your main folder path
    merge_all_js_css_files(folder_path, "compile.txt")
